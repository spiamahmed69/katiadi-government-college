import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} | ${SITE.nameEn}`,
    short_name: SITE.name,
    description:
      "কটিয়াদী সরকারি কলেজ — ১৯৬৮ সালে প্রতিষ্ঠিত, EIIN ১১০৪৩৪। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, কটিয়াদী, কিশোরগঞ্জ।",
    start_url: "/",
    display: "standalone",
    background_color: "#f1f5f9",
    theme_color: "#12314e",
    lang: "bn",
    icons: [
      { src: "/emblem.jpg", sizes: "500x563", type: "image/jpeg", purpose: "any" },
    ],
  };
}
