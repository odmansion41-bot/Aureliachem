import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/content";
import { DEFAULT_SETTINGS } from "@/db/seed-data";
import { LanguageProvider } from "@/components/LanguageProvider";
import { PwaProvider } from "@/components/PwaProvider";
import { DEFAULT_LOCALE } from "@/lib/i18n/languages";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// Allow public pages to be cached at the global CDN edge (ISR) and invalidated
// immediately via revalidatePath() when an admin edits content.
export const revalidate = 3600;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0057d9",
};

export async function generateMetadata(): Promise<Metadata> {
  let companyName = DEFAULT_SETTINGS.companyName;
  let tagline = DEFAULT_SETTINGS.tagline;
  let description = DEFAULT_SETTINGS.footerAbout;

  try {
    const settings = await getSiteSettings();
    companyName = settings.companyName || companyName;
    tagline = settings.tagline || tagline;
    description = settings.footerAbout || description;
  } catch {
    // fallback to defaults
  }

  return {
    title: {
      default: `${companyName} — ${tagline}`,
      template: `%s | ${companyName}`,
    },
    description,
    applicationName: companyName,
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: companyName,
    },
    formatDetection: {
      telephone: true,
      email: true,
      address: false,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        {
          url: "/icons/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  let appName = DEFAULT_SETTINGS.companyName;
  let logoUrl = DEFAULT_SETTINGS.logoUrl;
  try {
    const settings = await getSiteSettings();
    appName = settings.companyName || appName;
    logoUrl = settings.logoUrl || logoUrl;
  } catch {
    // fallback
  }

  return (
    <html
      lang={DEFAULT_LOCALE}
      dir="ltr"
      className={`${inter.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <link rel="preconnect" href="https://images.pexels.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://videos.pexels.com" />
      </head>
      <body className="min-h-dvh bg-white text-[#0a1f44] antialiased selection:bg-[#0095ff]/20 selection:text-[#0057d9]">
        <LanguageProvider initialLocale={DEFAULT_LOCALE}>
          <PwaProvider appName={appName} logoUrl={logoUrl}>
            {children}
          </PwaProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
