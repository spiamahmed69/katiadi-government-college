import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { IMG } from "@/lib/site";

export const metadata: Metadata = {
  title: "লাইব্রেরি | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের লাইব্রেরি — বই, জার্নাল ও শান্ত পরিবেশে পড়াশোনার ঠিকানা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/library" },
  openGraph: {
    title: "লাইব্রেরি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের লাইব্রেরি — বই, জার্নাল ও শান্ত পরিবেশে পড়াশোনার ঠিকানা।",
    url: "https://katiadi-government-college.vercel.app/library",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Library", path: "/library" }])} />
      <InnerHero eyebrow="Library" title="কলেজ লাইব্রেরি" subtitle="জ্ঞানের ভান্ডার — বই, জার্নাল ও শান্ত পরিবেশে পড়াশোনার নির্ভরযোগ্য ঠিকানা।" crumbs={[{ label: "Home", href: "/" }, { label: "Library" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
          <Image src={IMG.library} alt="কলেজ লাইব্রেরি" fill className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b45309]">Our Library</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#0f2a5a]">পড়াশোনার নির্ভরযোগ্য ঠিকানা</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#475569]">
            <p>কটিয়াদী সরকারি কলেজের লাইব্রেরিতে পাঠ্যবইয়ের পাশাপাশি সাহিত্য, ইতিহাস, বিজ্ঞানসহ বিভিন্ন বিষয়ের বই রয়েছে। শিক্ষার্থীরা কলেজ চলাকালীন সময়ে লাইব্রেরিতে বসে পড়াশোনা করতে পারে।</p>
            <p>লাইব্রেরির বইয়ের সংখ্যা, খোলার সময় ও সদস্য হওয়ার নিয়ম শীঘ্রই এই পাতায় যুক্ত করা হবে।</p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-8">
      <SectionHead center eyebrow="Features" title="লাইব্রেরির সুবিধা" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">পাঠ্যবই সংগ্রহ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যবই ও সহায়ক বই।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">শান্ত পরিবেশ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">মনোযোগ দিয়ে পড়াশোনার জন্য শান্ত ও পরিচ্ছন্ন পরিবেশ।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">জার্নাল ও ম্যাগাজিন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষামূলক জার্নাল ও ম্যাগাজিন পড়ার সুযোগ।</p>
        </div>
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="একাডেমিক ফাইল শীঘ্রই যুক্ত হচ্ছে" text="সিলেবাস, রুটিন ও অন্যান্য একাডেমিক ফাইলের ডাউনলোড লিংক শীঘ্রই এই পাতায় যুক্ত করা হবে।" />
    </section>
      </div>
    </>
  );
}
