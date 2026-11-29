import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { NOTICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "নোটিশ বোর্ড | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের নোটিশ বোর্ড — ভর্তি, পরীক্ষা, বৃত্তি ও অন্যান্য সরকারি নোটিশ।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/notices" },
  openGraph: {
    title: "নোটিশ বোর্ড | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের নোটিশ বোর্ড — ভর্তি, পরীক্ষা, বৃত্তি ও অন্যান্য সরকারি নোটিশ।",
    url: "https://katiadi-government-college.vercel.app/notices",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Notice Board", path: "/notices" }])} />
      <InnerHero eyebrow="Notice Board" title="নোটিশ বোর্ড" subtitle="কলেজের সব সরকারি নোটিশ — ভর্তি, পরীক্ষা, বৃত্তি ও অন্যান্য।" crumbs={[{ label: "Home", href: "/" }, { label: "Notice Board" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-5 md:grid-cols-2">
        {NOTICES.map((n) => (
          <Link key={n.slug} href={`/notices/${n.slug}`} className="group rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#0f2a5c] px-3 py-1 text-xs font-bold text-white">{n.no}</span>
              <span className="rounded-full bg-[#e2e8f0] px-3 py-1 text-xs font-bold text-[#0f2a5a]">{n.category}</span>
              {n.isNew && <span className="rounded-full bg-[#059669] px-3 py-1 text-xs font-bold text-white">New</span>}
            </div>
            <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0f2a5a] group-hover:text-[#1d4ed8]">{n.title}</h3>
            <p className="mt-2 text-xs font-semibold text-[#64748b]">প্রকাশ: {n.date}</p>
            <p className="mt-3 text-sm text-[#475569]">বিস্তারিত পড়তে ক্লিক করুন।</p>
          </Link>
        ))}
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="আরও নোটিশ শীঘ্রই যুক্ত হচ্ছে" text="নতুন নোটিশ প্রকাশিত হলে এই পাতায় যুক্ত করা হবে। জরুরি তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" />
    </section>
      </div>
    </>
  );
}
