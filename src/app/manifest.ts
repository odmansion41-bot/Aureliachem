import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/content";
import { DEFAULT_SETTINGS } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  let companyName = DEFAULT_SETTINGS.companyName;
  let description = DEFAULT_SETTINGS.footerAbout;

  try {
    const settings = await getSiteSettings();
    companyName = settings.companyName || companyName;
    description = settings.footerAbout || description;
  } catch {
    // fallback to defaults
  }

  const shortName =
    companyName.length > 15 ? companyName.split(" ")[0] : companyName;

  return {
    name: companyName,
    short_name: shortName,
    description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#ffffff",
    theme_color: "#0057d9",
    categories: ["business", "productivity", "shopping"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Chemical Catalog",
        short_name: "Catalog",
        url: "/#catalog",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "About & Branches",
        short_name: "About",
        url: "/about",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Contact & Enquiries",
        short_name: "Contact",
        url: "/contact",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Admin Portal",
        short_name: "Admin",
        url: "/admin",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
