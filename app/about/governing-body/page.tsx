import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "গভর্নিং বডি | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের গভর্নিং বডির সদস্যদের তালিকা।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/about/governing-body" },
  openGraph: {
    title: "গভর্নিং বডি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের গভর্নিং বডির সদস্যদের তালিকা।",
    url: "https://katiadi-government-college.vercel.app/about/governing-body",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Governing Body", path: "/about/governing-body" }])} />
      <InnerHero eyebrow="Governing Body" title="গভর্নিং বডি" subtitle="কলেজের প্রশাসনিক ও উন্নয়নমূলক সিদ্ধান্তে গভর্নিং বডি গুরুত্বপূর্ণ ভূমিকা পালন করে।" crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Governing Body" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="গভর্নিং বডির তালিকা শীঘ্রই যুক্ত হচ্ছে" text="গভর্নিং বডির সভাপতি ও সদস্যদের নাম ও পদবি যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে। তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Roles" title="গভর্নিং বডির দায়িত্ব" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সভাপতি</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">গভর্নিং বডির সভায় সভাপতিত্ব ও কলেজের সার্বিক উন্নয়ন তদারকি।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সদস্য</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষক প্রতিনিধি, অভিভাবক প্রতিনিধি ও শিক্ষানুরাগী সদস্যরা কলেজের নীতি নির্ধারণে মতামত দেন।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">সদস্য সচিব</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">কলেজের অধ্যক্ষ সদস্য সচিব হিসেবে গভর্নিং বডির সিদ্ধান্ত বাস্তবায়ন করেন।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
