import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { IMG } from "@/lib/site";

export const metadata: Metadata = {
  title: "আমাদের গল্প | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ইতিহাস — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/about" },
  openGraph: {
    title: "আমাদের গল্প | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ইতিহাস — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ।",
    url: "https://katiadi-government-college.vercel.app/about",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <InnerHero eyebrow="About Us" title="আমাদের গল্প" subtitle="১৯৬৮ সাল থেকে কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ হিসেবে শিক্ষা দান করে আসছে কটিয়াদী সরকারি কলেজ।" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
          <Image src={IMG.campus2} alt="কলেজ ক্যাম্পাস" fill className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b45309]">Our Story</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#0f2a5a]">১৯৬৮ সালের স্বপ্ন, আজকের বিদ্যাপীঠ</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#475569]">
            <p>কটিয়াদী উপজেলার বর্তমান পৌরসভা এলাকায় ১৯৬৮ সালে ৭.৭৮ একর জমির ওপর কলেজটি প্রতিষ্ঠা করেন তৎকালীন কটিয়াদী উচ্চ বিদ্যালয়ের প্রধান শিক্ষক মোজাফ্‌ফর উদ্দিন আহমদ।</p>
            <p>প্রতিষ্ঠাকালীন সময়ে কটিয়াদী উপজেলার নাম অনুসারেই “কটিয়াদী কলেজ” নামে কলেজটির নামকরণ করা হয়েছিল। পরবর্তীতে কলেজটিকে সরকারিকরণ ও ডিগ্রি কলেজে উন্নীত করা হলে কলেজটি “কটিয়াদী সরকারি ডিগ্রী কলেজ” নামে পরিচিতি পায়। কলেজটির প্রশাসনিক নাম “কটিয়াদী সরকারি কলেজ”।</p>
            <p>বর্তমানে কলেজটি কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। কলেজটি মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা এবং জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত।</p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead center eyebrow="At a Glance" title="এক নজরে কলেজ" />
<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <p className="text-3xl font-extrabold text-[#0f2a5a]">১৯৬৮</p>
          <p className="mt-1.5 text-sm font-semibold text-[#b45309]">প্রতিষ্ঠাকাল</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <p className="text-3xl font-extrabold text-[#0f2a5a]">৭.৭৮ একর</p>
          <p className="mt-1.5 text-sm font-semibold text-[#b45309]">ক্যাম্পাস</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <p className="text-3xl font-extrabold text-[#0f2a5a]">প্রায় ৩,০০০</p>
          <p className="mt-1.5 text-sm font-semibold text-[#b45309]">শিক্ষার্থী</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <p className="text-3xl font-extrabold text-[#0f2a5a]">১১০৪৩৪</p>
          <p className="mt-1.5 text-sm font-semibold text-[#b45309]">EIIN নম্বর</p>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead center eyebrow="History" title="ইতিহাসের মাইলফলক" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">১৯৬৮</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">প্রতিষ্ঠা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">১ জুলাই ১৯৬৮ — মোজাফ্‌ফর উদ্দিন আহমদ ৭.৭৮ একর জমির ওপর কটিয়াদী কলেজ প্রতিষ্ঠা করেন।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">১৯৭২</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ডিগ্রি অধিভুক্তি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ডিগ্রি (পাস) কোর্স জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত হয় — BA, BSS ও BBS কোর্স চালু।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">২০০০</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">BSc (পাস) চালু</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">বিজ্ঞান শাখার ডিগ্রি (পাস) কোর্স BSc চালু হয়, আসন ৩০টি।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">বর্তমান</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সরকারি কলেজ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">সরকারিকরণের পর কলেজটি কটিয়াদী সরকারি কলেজ নামে পরিচিত — উপজেলার সর্বোচ্চ বিদ্যাপীঠ।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead center eyebrow="Core Values" title="আমাদের মূল্যবোধ" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">জ্ঞান</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">জ্ঞান অর্জনই আমাদের প্রথম লক্ষ্য — পাঠ্যবইয়ের পাশাপাশি জীবনমুখী শিক্ষায় আমরা বিশ্বাসী।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">শৃঙ্খলা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শৃঙ্খলাপূর্ণ পরিবেশে পড়াশোনা — নিয়মিত উপস্থিতি, সময়ানুবর্তিতা ও দায়িত্বশীলতা।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">নৈতিকতা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">সৎ, মানবিক ও দেশপ্রেমিক নাগরিক হিসেবে শিক্ষার্থীদের গড়ে তোলাই আমাদের অঙ্গীকার।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
