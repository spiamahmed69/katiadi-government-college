import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "ভর্তি | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজে ভর্তি — একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির প্রক্রিয়া, যোগ্যতা, প্রয়োজনীয় কাগজপত্র ও ফি।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/admission" },
  openGraph: {
    title: "ভর্তি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজে ভর্তি — একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির প্রক্রিয়া, যোগ্যতা, প্রয়োজনীয় কাগজপত্র ও ফি।",
    url: "https://katiadi-government-college.vercel.app/admission",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Admission", path: "/admission" }])} />
      <InnerHero eyebrow="Admission" title="ভর্তি তথ্য" subtitle="একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির প্রক্রিয়া, যোগ্যতা, তারিখ ও ফি — সব তথ্য এক জায়গায়।" crumbs={[{ label: "Home", href: "/" }, { label: "Admission" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
      <SectionHead center eyebrow="How to Apply" title="ভর্তির প্রক্রিয়া — ৫ ধাপে" />
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">1</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">বিজ্ঞপ্তি দেখুন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ভর্তির বিজ্ঞপ্তি নোটিশ বোর্ড ও বোর্ড/জাতীয় বিশ্ববিদ্যালয়ের ওয়েবসাইটে প্রকাশিত হয়।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">2</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">অনলাইনে আবেদন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একাদশ শ্রেণির জন্য বোর্ডের কেন্দ্রীয় পদ্ধতিতে, ডিগ্রির জন্য জাতীয় বিশ্ববিদ্যালয়ের পোর্টালে আবেদন করুন।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">3</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">মেধাতালিকা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">মেধাতালিকা প্রকাশের পর নির্বাচিত শিক্ষার্থীদের তালিকা নোটিশ বোর্ডে দেওয়া হয়।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">4</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">ফি জমা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">নির্ধারিত সময়ের মধ্যে ভর্তি ফি জমা দিয়ে ভর্তি নিশ্চিত করুন।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">5</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">কাগজপত্র জমা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">প্রয়োজনীয় কাগজপত্র কলেজ অফিসে জমা দিয়ে ভর্তি সম্পন্ন করুন।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Eligibility & Dates" title="যোগ্যতা ও গুরুত্বপূর্ণ তারিখ" />
<div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">যোগ্যতা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একাদশ শ্রেণিতে ভর্তির জন্য এসএসসি/সমমান পরীক্ষায় উত্তীর্ণ হতে হবে। ডিগ্রি (পাস) ভর্তির জন্য এইচএসসি/সমমান পরীক্ষায় উত্তীর্ণ হতে হবে। বিস্তারিত যোগ্যতা ভর্তি বিজ্ঞপ্তিতে উল্লেখ থাকে।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">গুরুত্বপূর্ণ তারিখ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ভর্তির আবেদনের সময়সূচি বোর্ড ও জাতীয় বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি অনুযায়ী নির্ধারিত হয়। সর্বশেষ তারিখের জন্য নোটিশ বোর্ড দেখুন।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">প্রয়োজনীয় কাগজপত্র</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">এসএসসি/এইচএসসি পরীক্ষার ট্রান্সক্রিপ্ট ও সনদপত্রের কপি, জন্ম নিবন্ধন, পাসপোর্ট সাইজের ছবি ও অভিভাবকের জাতীয় পরিচয়পত্রের কপি।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">যোগাযোগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন — ফোন: ০১৭১৪৬৩৭৪২৩।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Fee Structure" title="ফি কাঠামো (যাচাই করা তথ্য)" />
<div className="scroll-x overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-[#0f2a5c] text-white">
              <th className="px-5 py-3.5 font-bold">খাত</th>
              <th className="px-5 py-3.5 font-bold">পরিমাণ</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="px-5 py-3.5 font-medium text-[#475569]">ডিগ্রি (পাস) ১ম বর্ষ সেশন ফি — BA / BSS / BSc</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">২,৭৯৫ টাকা</td>
            </tr>
            <tr className="bg-[#f8fafc]">
              <td className="px-5 py-3.5 font-medium text-[#475569]">ডিগ্রি (পাস) ১ম বর্ষ সেশন ফি — BBS</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">২,৬৯৫ টাকা</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="অন্যান্য ফি শীঘ্রই যুক্ত হচ্ছে" text="ভর্তি ফি ও অন্যান্য ফির বিস্তারিত তালিকা ভর্তি বিজ্ঞপ্তি প্রকাশের পর এই পাতায় যুক্ত করা হবে। উপরের সেশন ফি কলেজের সরকারি নোটিশ নং ২৬০ (১৬/১১/২০২৬) অনুযায়ী।" />
    </section>

    <section className="py-8">
<div className="rounded-2xl bg-gradient-to-r from-[#0b1f4b] via-[#0f2a5c] to-[#09367f] px-8 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold sm:text-3xl">ভর্তির আবেদন করতে প্রস্তুত?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">অনলাইন আবেদন ফরম পূরণ করুন অথবা কলেজ অফিসে যোগাযোগ করুন।</p>
        <Link href="/admission/apply" className="mt-6 inline-block rounded-full bg-[#f59e0b] px-7 py-3 text-sm font-bold text-[#0b2447]">Apply Online</Link>
      </div>
    </section>
      </div>
    </>
  );
}
