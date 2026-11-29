import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "একাডেমিক প্রোগ্রাম | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের একাডেমিক প্রোগ্রাম — উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ) ও ডিগ্রি (পাস) ৪টি কোর্স।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/programs" },
  openGraph: {
    title: "একাডেমিক প্রোগ্রাম | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের একাডেমিক প্রোগ্রাম — উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ) ও ডিগ্রি (পাস) ৪টি কোর্স।",
    url: "https://katiadi-government-college.vercel.app/academic/programs",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Academic", path: "/academic/programs" }, { name: "Programs", path: "/academic/programs" }])} />
      <InnerHero eyebrow="Academic" title="একাডেমিক প্রোগ্রাম" subtitle="উচ্চ মাধ্যমিক ও জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত ডিগ্রি (পাস) — কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ।" crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Programs" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-3">
      <Link href="/departments/hsc">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">উচ্চ মাধ্যমিক</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা অধিভুক্ত। শাখা ও আসনসংখ্যার বিস্তারিত তথ্য শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
          </div>
      </Link>
      <Link href="/departments">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ডিগ্রি (পাস)</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ডিগ্রি (পাস) — ৪টি কোর্স</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত। BA, BSS, BBS ও BSc (পাস) — মোট ৩৮০ আসন।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিভাগ দেখুন →</span>
          </div>
      </Link>
      <Link href="/library">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">লাইব্রেরি</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">লাইব্রেরি ও পাঠাগার</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">পড়াশোনা ও গবেষণার জন্য কলেজ লাইব্রেরি।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">লাইব্রেরি দেখুন →</span>
          </div>
      </Link>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Degree Programs" title="ডিগ্রি (পাস) কোর্সের তালিকা" />
<div className="scroll-x overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-[#0f2a5c] text-white">
              <th className="px-5 py-3.5 font-bold">কোর্স</th>
              <th className="px-5 py-3.5 font-bold">আসন</th>
              <th className="px-5 py-3.5 font-bold">অধিভুক্ত</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="px-5 py-3.5 font-medium text-[#475569]">বি.এ. (পাস) — B.A. (Pass)</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">২৫০</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">১৯৭২</td>
            </tr>
            <tr className="bg-[#f8fafc]">
              <td className="px-5 py-3.5 font-medium text-[#475569]">বি.এস.এস. (পাস) — B.S.S. (Pass)</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">৬০</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">১৯৭২</td>
            </tr>
            <tr className="bg-white">
              <td className="px-5 py-3.5 font-medium text-[#475569]">বি.বি.এস. (পাস) — B.B.S. (Pass)</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">৪০</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">১৯৭২</td>
            </tr>
            <tr className="bg-[#f8fafc]">
              <td className="px-5 py-3.5 font-medium text-[#475569]">বি.এসসি. (পাস) — B.Sc. (Pass)</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">৩০</td>
              <td className="px-5 py-3.5 font-medium text-[#475569]">২০০০</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Program Details" title="প্রোগ্রাম সম্পর্কে" />
<div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">উচ্চ মাধ্যমিক</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একাদশ ও দ্বাদশ শ্রেণি — ঢাকা শিক্ষা বোর্ডের পাঠ্যক্রম অনুযায়ী পাঠদান ও পরীক্ষা।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">ডিগ্রি (পাস)</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">তিন বছর মেয়াদি স্নাতক (পাস) কোর্স — জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম ও পরীক্ষা পদ্ধতি অনুযায়ী।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">ভর্তি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একাদশ শ্রেণির ভর্তি বোর্ডের কেন্দ্রীয় প্রক্রিয়ায়; ডিগ্রি (পাস) ভর্তি জাতীয় বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি অনুযায়ী।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">পরীক্ষা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">অভ্যন্তরীণ পরীক্ষা কলেজে এবং চূড়ান্ত পরীক্ষা বোর্ড / জাতীয় বিশ্ববিদ্যালয়ের অধীনে অনুষ্ঠিত হয়।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
