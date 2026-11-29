import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "শিক্ষক ও কর্মচারী | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের শিক্ষকমণ্ডলী ও কর্মচারীদের তালিকা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/teachers" },
  openGraph: {
    title: "শিক্ষক ও কর্মচারী | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের শিক্ষকমণ্ডলী ও কর্মচারীদের তালিকা।",
    url: "https://katiadi-government-college.vercel.app/teachers",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Teachers & Staffs", path: "/teachers" }])} />
      <InnerHero eyebrow="Teachers & Staffs" title="শিক্ষক ও কর্মচারী" subtitle="অভিজ্ঞ শিক্ষকমণ্ডলী ও নিবেদিতপ্রাণ কর্মচারীবৃন্দ — কলেজের প্রাণ।" crumbs={[{ label: "Home", href: "/" }, { label: "Teachers & Staffs" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
      <SectionHead eyebrow="Leadership" title="কলেজ প্রশাসন" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">ভারপ্রাপ্ত অধ্যক্ষ</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">মোঃ হারুন আর রশিদ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">সহকারী অধ্যাপক (নন-ক্যাডার), হিসাববিজ্ঞান বিভাগ। কলেজের সরকারি নোটিশ অনুযায়ী ভারপ্রাপ্ত অধ্যক্ষ হিসেবে দায়িত্ব পালন করছেন।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="শিক্ষকদের পূর্ণ তালিকা শীঘ্রই যুক্ত হচ্ছে" text="সব বিভাগের শিক্ষকদের নাম, পদবি ও বিভাগ যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Departments" title="বিভাগভিত্তিক শিক্ষক" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">হিসাববিজ্ঞান বিভাগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">মানবিক বিভাগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">বিজ্ঞান বিভাগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ব্যবসায় শিক্ষা বিভাগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
