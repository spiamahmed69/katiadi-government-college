import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "ডাউনলোড | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ডাউনলোড — ভর্তি ফরম, রুটিন, সিলেবাস ও অন্যান্য ফাইল।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/downloads" },
  openGraph: {
    title: "ডাউনলোড | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ডাউনলোড — ভর্তি ফরম, রুটিন, সিলেবাস ও অন্যান্য ফাইল।",
    url: "https://katiadi-government-college.vercel.app/downloads",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Downloads", path: "/downloads" }])} />
      <InnerHero eyebrow="Downloads" title="ডাউনলোড" subtitle="ভর্তি ফরম, রুটিন, সিলেবাস ও অন্যান্য প্রয়োজনীয় ফাইল।" crumbs={[{ label: "Home", href: "/" }, { label: "Downloads" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="ডাউনলোড ফাইল শীঘ্রই যুক্ত হচ্ছে" text="ভর্তি ফরম, ক্লাস রুটিন, পরীক্ষার রুটিন, সিলেবাস ও অন্যান্য ফাইলের ডাউনলোড লিংক শীঘ্রই এই পাতায় যুক্ত করা হবে।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Categories" title="যেসব ফাইল আসছে" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ভর্তি ফরম</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির আবেদন ফরম।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">রুটিন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ক্লাস রুটিন ও পরীক্ষার রুটিনের পিডিএফ।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সিলেবাস</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">কোর্সভিত্তিক সিলেবাসের পিডিএফ।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
