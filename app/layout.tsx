import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
import "./globals.css";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12314e",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
    template: "%s | কটিয়াদী সরকারি কলেজ",
  },
  description:
    "কটিয়াদী সরকারি কলেজ — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪, কটিয়াদী, কিশোরগঞ্জ।",
  keywords: [
    "কটিয়াদী সরকারি কলেজ",
    "Katiadi Government College",
    "কটিয়াদী কলেজ",
    "EIIN 110434",
    "কিশোরগঞ্জ কলেজ",
    "ডিগ্রি পাস ভর্তি",
    "একাদশ শ্রেণি ভর্তি",
  ],
  authors: [{ name: SITE.name, url: SITE.baseUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "education",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "Pd46u__EeyOPdA7vH25QqWr38fpgo_v_n2uSozTBhkY",
  },
  alternates: { canonical: SITE.baseUrl },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: SITE.name,
    url: SITE.baseUrl,
    title: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
    description:
      "১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪।",
    images: [{ url: "/emblem.jpg", width: 500, height: 563, alt: "কটিয়াদী সরকারি কলেজের প্রতীক" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
    description:
      "১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪।",
    images: ["/emblem.jpg"],
  },
  icons: { icon: "/emblem.jpg", apple: "/emblem.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`h-full antialiased ${hind.variable} ${poppins.variable}`}>
      <body className="flex min-h-full flex-col bg-[#f1f5f9]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
