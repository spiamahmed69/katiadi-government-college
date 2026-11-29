import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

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
    <html lang="bn" className="h-full antialiased">
      <head>
        <meta name="google-site-verification" content="Pd46u__EeyOPdA7vH25QqWr38fpgo_v_n2uSozTBhkY" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
