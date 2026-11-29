import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { DEPARTMENTS, HSC_CARD } from "@/lib/site";

export const metadata: Metadata = {
  title: "বিভাগসমূহ | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের বিভাগসমূহ — ডিগ্রি (পাস) ৪টি কোর্স ও উচ্চ মাধ্যমিক প্রোগ্রাম।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/departments" },
  openGraph: {
    title: "বিভাগসমূহ | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের বিভাগসমূহ — ডিগ্রি (পাস) ৪টি কোর্স ও উচ্চ মাধ্যমিক প্রোগ্রাম।",
    url: "https://katiadi-government-college.vercel.app/departments",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Departments", path: "/departments" }])} />
      <InnerHero eyebrow="Departments" title="বিভাগসমূহ" subtitle="ডিগ্রি (পাস) ৪টি কোর্স ও উচ্চ মাধ্যমিক প্রোগ্রাম — প্রতিটি বিভাগের বিস্তারিত দেখুন।" crumbs={[{ label: "Home", href: "/" }, { label: "Departments" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-2">
        {DEPARTMENTS.map((d) => (
          <Link key={d.slug} href={`/departments/${d.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <Image src={d.image} alt={d.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{d.level}</span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">{d.name} <span className="text-sm font-semibold text-[#64748b]">({d.nameEn})</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{d.desc}</p>
              <p className="mt-3 text-sm font-bold text-[#15803d]">{d.seats} • {d.affiliated}</p>
              <span className="mt-3 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
            </div>
          </Link>
        ))}
        <Link href="/departments/hsc" className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <div className="relative h-44 overflow-hidden">
            <Image src={HSC_CARD.image} alt={HSC_CARD.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{HSC_CARD.level}</span>
          </div>
          <div className="p-6">
            <h3 className="text-lg font-extrabold text-[#0f2a5a]">{HSC_CARD.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{HSC_CARD.desc}</p>
            <p className="mt-3 text-sm font-bold text-[#15803d]">{HSC_CARD.affiliated}</p>
            <span className="mt-3 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
          </div>
        </Link>
      </div>
    </section>
      </div>
    </>
  );
}
