import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "সিলেবাস | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের সিলেবাস — উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যক্রম।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/syllabus" },
  openGraph: {
    title: "সিলেবাস | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের সিলেবাস — উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যক্রম।",
    url: "https://katiadi-government-college.vercel.app/academic/syllabus",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Academic", path: "/academic/programs" }, { name: "Syllabus", path: "/academic/syllabus" }])} />
      <InnerHero eyebrow="Academic" title="সিলেবাস" subtitle="উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যক্রম।" crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Syllabus" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-3">
      <Link href="/departments/ba-pass">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ডিগ্রি (পাস)</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">বি.এ. (পাস)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ২৫০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিভাগ দেখুন →</span>
          </div>
      </Link>
      <Link href="/departments/bss-pass">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ডিগ্রি (পাস)</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">বি.এস.এস. (পাস)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৬০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিভাগ দেখুন →</span>
          </div>
      </Link>
      <Link href="/departments/bbs-pass">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ডিগ্রি (পাস)</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">বি.বি.এস. (পাস)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৪০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিভাগ দেখুন →</span>
          </div>
      </Link>
      <Link href="/departments/bsc-pass">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ডিগ্রি (পাস)</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">বি.এসসি. (পাস)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৩০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিভাগ দেখুন →</span>
          </div>
      </Link>
      <Link href="/departments/hsc">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">উচ্চ মাধ্যমিক</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">ঢাকা শিক্ষা বোর্ডের পাঠ্যক্রম অনুযায়ী। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
          </div>
      </Link>
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে" text="প্রতিটি কোর্সের বিষয়ভিত্তিক বিস্তারিত সিলেবাস পিডিএফ আকারে ডাউনলোডের জন্য শীঘ্রই এই পাতায় যুক্ত করা হবে।" />
    </section>
      </div>
    </>
  );
}
