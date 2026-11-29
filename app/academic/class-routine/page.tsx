import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "ক্লাস রুটিন | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ক্লাস রুটিন — শ্রেণি ও শাখা অনুযায়ী সাপ্তাহিক ক্লাসের সময়সূচি।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/class-routine" },
  openGraph: {
    title: "ক্লাস রুটিন | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ক্লাস রুটিন — শ্রেণি ও শাখা অনুযায়ী সাপ্তাহিক ক্লাসের সময়সূচি।",
    url: "https://katiadi-government-college.vercel.app/academic/class-routine",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Academic", path: "/academic/programs" }, { name: "Class Routine", path: "/academic/class-routine" }])} />
      <InnerHero eyebrow="Academic" title="ক্লাস রুটিন" subtitle="শ্রেণি ও শাখা অনুযায়ী সাপ্তাহিক ক্লাসের সময়সূচি।" crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Class Routine" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="২০২৬ শিক্ষাবর্ষের ক্লাস রুটিন শীঘ্রই যুক্ত হচ্ছে" text="শ্রেণি ও শাখাভিত্তিক ক্লাস রুটিন চূড়ান্ত হলে এই পাতায় প্রকাশ করা হবে। আপাতত রুটিন সংক্রান্ত তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Instructions" title="শিক্ষার্থীদের জন্য নির্দেশনা" />
<div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">সময়মতো উপস্থিতি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">প্রতিটি ক্লাসে নির্ধারিত সময়ে উপস্থিত থাকা বাধ্যতামূলক।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">রুটিন পরিবর্তন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">রুটিনে কোনো পরিবর্তন হলে নোটিশ বোর্ডে জানিয়ে দেওয়া হবে।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">অনুপস্থিতি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">অনুপস্থিতির ক্ষেত্রে শ্রেণি শিক্ষকের অনুমতি নিতে হবে।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
