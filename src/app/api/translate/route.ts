import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { z } from "zod";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { translationCache } from "@/db/schema";
import { ensureSeeded } from "@/lib/content";
import { getLanguageMeta, isValidLocale, type LocaleCode } from "@/lib/i18n/languages";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const requestSchema = z.object({
  targetLang: z.string().trim().min(2).max(10),
  texts: z.array(z.string().max(12000)).min(1).max(150),
});

function hashText(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function shouldSkipTranslation(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  if (trimmed.length <= 1) return true;
  // Pure numbers, symbols, CAS numbers, emails, URLs, certificate codes
  if (/^[\d\s.,:%+±\-–—/•|()[\]#]+$/.test(trimmed)) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  return false;
}

async function translateChunk(text: string, googleLang: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      googleLang
    )}&dt=t`;
    const body = new URLSearchParams({ q: text }).toString();
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "User-Agent": "Mozilla/5.0",
      },
      body,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return text;
    const data = (await res.json()) as unknown;
    if (!Array.isArray(data) || !Array.isArray(data[0])) return text;
    const segments = data[0] as unknown[];
    const joined = segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
      .join("");
    return joined || text;
  } catch {
    return text;
  } finally {
    clearTimeout(timer);
  }
}

async function translateSingle(text: string, googleLang: string): Promise<string> {
  if (text.length <= 3000) {
    return translateChunk(text, googleLang);
  }
  // Split very long documents (e.g. legal policies) on blank lines
  const parts = text.split(/(\n\s*\n)/);
  const out: string[] = [];
  for (const part of parts) {
    if (/^\n\s*\n$/.test(part) || !part.trim()) {
      out.push(part);
    } else {
      out.push(await translateChunk(part, googleLang));
    }
  }
  return out.join("");
}

async function runWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  async function runner() {
    while (true) {
      const idx = cursor++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx]);
    }
  }
  const runners = Array.from({ length: Math.min(limit, items.length) }, () =>
    runner()
  );
  await Promise.all(runners);
  return results;
}

export async function POST(req: Request) {
  try {
    await ensureSeeded();
    const body = await req.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid translation request." },
        { status: 400 }
      );
    }

    const { targetLang, texts } = parsed.data;
    if (!isValidLocale(targetLang) || targetLang === "en") {
      const passthrough: Record<string, string> = {};
      for (const t of texts) passthrough[t] = t;
      return NextResponse.json({ translations: passthrough });
    }

    const locale: LocaleCode = targetLang;
    const meta = getLanguageMeta(locale);

    // Deduplicate and classify
    const unique = Array.from(new Set(texts));
    const translations: Record<string, string> = {};
    const toLookup: Array<{ text: string; hash: string }> = [];

    for (const text of unique) {
      if (shouldSkipTranslation(text)) {
        translations[text] = text;
      } else {
        toLookup.push({ text, hash: hashText(text) });
      }
    }

    if (toLookup.length === 0) {
      return NextResponse.json({ translations });
    }

    // Check PostgreSQL cache
    const hashes = toLookup.map((i) => i.hash);
    const cachedRows = await db
      .select({
        sourceHash: translationCache.sourceHash,
        translatedText: translationCache.translatedText,
      })
      .from(translationCache)
      .where(
        and(
          eq(translationCache.targetLang, locale),
          inArray(translationCache.sourceHash, hashes)
        )
      );

    const cachedMap = new Map(
      cachedRows.map((r) => [r.sourceHash, r.translatedText])
    );

    const misses: Array<{ text: string; hash: string }> = [];
    for (const item of toLookup) {
      const hit = cachedMap.get(item.hash);
      if (hit !== undefined) {
        translations[item.text] = hit;
      } else {
        misses.push(item);
      }
    }

    // Translate cache misses concurrently
    if (misses.length > 0) {
      const fetched = await runWithConcurrency(misses, 10, async (item) => {
        const translated = await translateSingle(item.text, meta.googleCode);
        return { ...item, translated };
      });

      const rowsToInsert: Array<typeof translationCache.$inferInsert> = [];
      for (const item of fetched) {
        translations[item.text] = item.translated;
        // Only cache if we actually got a translation or short string
        if (item.translated && item.translated !== item.text) {
          rowsToInsert.push({
            sourceHash: item.hash,
            targetLang: locale,
            sourceText: item.text.slice(0, 12000),
            translatedText: item.translated,
          });
        }
      }

      if (rowsToInsert.length > 0) {
        try {
          await db
            .insert(translationCache)
            .values(rowsToInsert)
            .onConflictDoNothing();
        } catch (err) {
          console.error("Failed to persist translation cache:", err);
        }
      }
    }

    return NextResponse.json({ translations });
  } catch (err) {
    console.error("Translate API error:", err);
    return NextResponse.json(
      { error: "Translation service unavailable." },
      { status: 500 }
    );
  }
}
