import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "পরীক্ষার রুটিন | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের পরীক্ষার রুটিন — অভ্যন্তরীণ ও চূড়ান্ত পরীক্ষার সময়সূচি।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/exam-routine" },
  openGraph: {
    title: "পরীক্ষার রুটিন | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের পরীক্ষার রুটিন — অভ্যন্তরীণ ও চূড়ান্ত পরীক্ষার সময়সূচি।",
    url: "https://katiadi-government-college.vercel.app/academic/exam-routine",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Academic", path: "/academic/programs" }, { name: "Exam Routine", path: "/academic/exam-routine" }])} />
      <InnerHero eyebrow="Academic" title="পরীক্ষার রুটিন" subtitle="অভ্যন্তরীণ ও চূড়ান্ত পরীক্ষার সময়সূচি।" crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Exam Routine" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="পরীক্ষার রুটিন শীঘ্রই যুক্ত হচ্ছে" text="আসন্ন পরীক্ষার রুটিন প্রকাশিত হলে এই পাতায় যুক্ত করা হবে। পরীক্ষা সংক্রান্ত সর্বশেষ তথ্যের জন্য নোটিশ বোর্ড দেখুন।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Exam Instructions" title="পরীক্ষার নির্দেশনা" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">প্রবেশপত্র</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">পরীক্ষায় অংশ নিতে প্রবেশপত্র সঙ্গে আনতে হবে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সময়</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">পরীক্ষা শুরুর অন্তত ৩০ মিনিট আগে হলে উপস্থিত থাকতে হবে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">শৃঙ্খলা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">পরীক্ষার হলে মোবাইল ফোন ও অননুমোদিত উপকরণ নিষিদ্ধ।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
