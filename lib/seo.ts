import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/* One metadata builder for every page: unique title/description,
   canonical, OpenGraph (bn_BD), Twitter card and robots. */

export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const url = `${SITE.baseUrl}${path}`;
  const img = image ?? "/emblem.jpg";
  return {
    title: { absolute: title },
    description,
    keywords: [
      "কটিয়াদী সরকারি কলেজ",
      "Katiadi Government College",
      "কটিয়াদী কলেজ",
      "EIIN 110434",
      "কিশোরগঞ্জ কলেজ",
    ],
    authors: [{ name: SITE.name, url: SITE.baseUrl }],
    creator: SITE.name,
    publisher: SITE.name,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "bn_BD",
      type,
      images: [{ url: img, alt: `${SITE.name} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
  };
}
