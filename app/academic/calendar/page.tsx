import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "একাডেমিক ক্যালেন্ডার | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের একাডেমিক ক্যালেন্ডার — মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/calendar" },
  openGraph: {
    title: "একাডেমিক ক্যালেন্ডার | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের একাডেমিক ক্যালেন্ডার — মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা।",
    url: "https://katiadi-government-college.vercel.app/academic/calendar",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Academic", path: "/academic/programs" }, { name: "Academic Calendar", path: "/academic/calendar" }])} />
      <InnerHero eyebrow="Academic" title="একাডেমিক ক্যালেন্ডার" subtitle="মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা।" crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Academic Calendar" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="২০২৬ শিক্ষাবর্ষের একাডেমিক ক্যালেন্ডার শীঘ্রই যুক্ত হচ্ছে" text="মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা চূড়ান্ত হলে এই পাতায় প্রকাশ করা হবে।" />
    </section>

    <section className="py-8">
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">জানুয়ারি – জুন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষাবর্ষের প্রথমার্ধ — ভর্তি, ক্লাস শুরু ও প্রথম সাময়িক পরীক্ষা। বিস্তারিত শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">জুলাই – ডিসেম্বর</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষাবর্ষের দ্বিতীয়ার্ধ — বার্ষিক পরীক্ষা, ফলাফল ও বার্ষিক অনুষ্ঠান। বিস্তারিত শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ছুটির তালিকা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">সরকারি ছুটি ও কলেজের নির্ধারিত ছুটির তালিকা শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
