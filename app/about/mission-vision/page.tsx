import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "লক্ষ্য ও উদ্দেশ্য | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের লক্ষ্য (Mission) ও উদ্দেশ্য (Vision) — জ্ঞান, শৃঙ্খলা ও নৈতিকতায় শিক্ষার্থীদের গড়ে তোলা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/about/mission-vision" },
  openGraph: {
    title: "লক্ষ্য ও উদ্দেশ্য | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের লক্ষ্য (Mission) ও উদ্দেশ্য (Vision) — জ্ঞান, শৃঙ্খলা ও নৈতিকতায় শিক্ষার্থীদের গড়ে তোলা।",
    url: "https://katiadi-government-college.vercel.app/about/mission-vision",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Mission & Vision", path: "/about/mission-vision" }])} />
      <InnerHero eyebrow="Mission & Vision" title="লক্ষ্য ও উদ্দেশ্য" subtitle="জ্ঞান, শৃঙ্খলা ও নৈতিকতায় গড়ে উঠুক প্রতিটি শিক্ষার্থী।" crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Mission & Vision" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">Mission</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">আমাদের লক্ষ্য</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">কটিয়াদী উপজেলার প্রতিটি শিক্ষার্থীকে মানসম্মত উচ্চশিক্ষা দেওয়া — যাতে তারা জ্ঞান, দক্ষতা ও নৈতিকতায় সমৃদ্ধ হয়ে দেশের সেবায় এগিয়ে আসতে পারে।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">Vision</span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">আমাদের উদ্দেশ্য</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">একটি আধুনিক, শৃঙ্খলাপূর্ণ ও শিক্ষার্থীবান্ধব শিক্ষাপ্রতিষ্ঠান হিসেবে কটিয়াদী সরকারি কলেজকে কিশোরগঞ্জ জেলার অন্যতম শ্রেষ্ঠ কলেজে পরিণত করা।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Our Goals" title="আমাদের অঙ্গীকার" />
<div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">মানসম্মত শিক্ষা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">নিয়মিত ক্লাস, অভিজ্ঞ শিক্ষকমণ্ডলী ও শৃঙ্খলাপূর্ণ পরিবেশে পাঠদান।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">নৈতিক শিক্ষা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">পাঠ্যবইয়ের পাশাপাশি সততা, শৃঙ্খলা ও মানবিক মূল্যবোধের চর্চা।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">সহশিক্ষা কার্যক্রম</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">খেলাধুলা, সাংস্কৃতিক অনুষ্ঠান, বিতর্ক ও ক্লাব কার্যক্রমে শিক্ষার্থীদের অংশগ্রহণ।</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">অভিভাবক সম্পৃক্ততা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষার্থীর অগ্রগতিতে অভিভাবকদের সঙ্গে নিয়মিত যোগাযোগ।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
