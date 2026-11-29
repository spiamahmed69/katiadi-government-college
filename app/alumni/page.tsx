import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "প্রাক্তন শিক্ষার্থী | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা — সাবেক আইজিপি ও সাংসদ নূর মোহাম্মদসহ গর্বিত প্রাক্তনরা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/alumni" },
  openGraph: {
    title: "প্রাক্তন শিক্ষার্থী | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা — সাবেক আইজিপি ও সাংসদ নূর মোহাম্মদসহ গর্বিত প্রাক্তনরা।",
    url: "https://katiadi-government-college.vercel.app/alumni",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Alumni", path: "/alumni" }])} />
      <InnerHero eyebrow="Alumni" title="প্রাক্তন শিক্ষার্থী" subtitle="কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা দেশের বিভিন্ন ক্ষেত্রে সাফল্যের সঙ্গে কাজ করছেন।" crumbs={[{ label: "Home", href: "/" }, { label: "Alumni" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-3">
      <Link href="/blog/nur-mohammad-alumnus">          <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">সাবেক আইজিপি ও সাংসদ</span>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">নূর মোহাম্মদ</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">বাংলাদেশ পুলিশের সাবেক মহাপরিদর্শক (আইজিপি) এবং কিশোরগঞ্জ-২ আসনের সাবেক সংসদ সদস্য।</p>
            <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত পড়ুন →</span>
          </div>
      </Link>
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="আরও প্রাক্তন শিক্ষার্থীর তথ্য শীঘ্রই যুক্ত হচ্ছে" text="আরও প্রাক্তন শিক্ষার্থীর তথ্য সংগ্রহের কাজ চলছে। আপনি প্রাক্তন শিক্ষার্থী হলে কলেজ অফিসে যোগাযোগ করে আপনার তথ্য যুক্ত করতে পারেন।" />
    </section>
      </div>
    </>
  );
}
