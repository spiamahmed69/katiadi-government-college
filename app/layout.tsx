import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://katiadi-government-college.vercel.app"),
  title: {
    default: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
    template: "%s | কটিয়াদী সরকারি কলেজ",
  },
  description:
    "কটিয়াদী সরকারি কলেজ — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪, কটিয়াদী, কিশোরগঞ্জ।",
  keywords: ["কটিয়াদী সরকারি কলেজ", "Katiadi Government College", "কটিয়াদী কলেজ", "EIIN 110434", "কিশোরগঞ্জ কলেজ"],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "কটিয়াদী সরকারি কলেজ",
    images: [{ url: "/emblem.jpg", width: 500, height: 563, alt: "কটিয়াদী সরকারি কলেজের প্রতীক" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`h-full antialiased ${inter.variable} ${jakarta.variable}`}>
      <head>
        <meta name="google-site-verification" content="Pd46u__EeyOPdA7vH25QqWr38fpgo_v_n2uSozTBhkY" />
      </head>
      <body className="flex min-h-full flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
