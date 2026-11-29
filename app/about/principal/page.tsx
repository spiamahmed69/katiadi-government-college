import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "অধ্যক্ষের বার্তা | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদের বার্তা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/about/principal" },
  openGraph: {
    title: "অধ্যক্ষের বার্তা | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদের বার্তা।",
    url: "https://katiadi-government-college.vercel.app/about/principal",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Principal's Message", path: "/about/principal" }])} />
      <InnerHero eyebrow="Principal's Message" title="অধ্যক্ষের বার্তা" subtitle="ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদ, সহকারী অধ্যাপক (নন-ক্যাডার), হিসাববিজ্ঞান বিভাগ।" crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Principal's Message" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-[#475569]">
        <p>প্রিয় শিক্ষার্থীবৃন্দ, কটিয়াদী সরকারি কলেজ ১৯৬৮ সাল থেকে এ অঞ্চলের শিক্ষার্থীদের উচ্চশিক্ষার দ্বার উন্মোচন করে আসছে। আমাদের লক্ষ্য শুধু পরীক্ষায় ভালো ফল নয় — জ্ঞান, শৃঙ্খলা ও নৈতিকতায় একজন সম্পূর্ণ মানুষ হিসেবে তোমাদের গড়ে তোলা।</p>
        <p>নিয়মিত ক্লাসে উপস্থিত থাকো, শিক্ষকদের নির্দেশনা মেনে চলো এবং নিজের লক্ষ্য ঠিক রেখে এগিয়ে যাও। কলেজের প্রতিটি শিক্ষক তোমাদের সাফল্যের জন্য পাশে আছেন।</p>
        <p>অভিভাবকদের প্রতি অনুরোধ — সন্তানের পড়াশোনার খোঁজ রাখুন, কলেজের সঙ্গে যোগাযোগ রাখুন। শিক্ষার্থী, শিক্ষক ও অভিভাবকের সম্মিলিত প্রচেষ্টাতেই একটি ভালো ফলাফল সম্ভব।</p>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="About the Principal" title="ভারপ্রাপ্ত অধ্যক্ষ সম্পর্কে" />
<div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">নাম</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">মোঃ হারুন আর রশিদ</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">পদবি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">ভারপ্রাপ্ত অধ্যক্ষ ও সহকারী অধ্যাপক (নন-ক্যাডার)</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">বিভাগ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">হিসাববিজ্ঞান বিভাগ</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">তথ্যসূত্র</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">কলেজের সরকারি নোটিশ নং ২৫২ (০২/১১/২০২৬) ও নং ২৬০ (১৬/১১/২০২৬) অনুযায়ী।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
