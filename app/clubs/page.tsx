import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { CLUBS } from "@/lib/site";

export const metadata: Metadata = {
  title: "সব ক্লাব | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ক্লাবসমূহ — বিজ্ঞান ক্লাব, বিতর্ক ক্লাব, সাংস্কৃতিক ক্লাব, ক্রীড়া ক্লাব, রোভার স্কাউট ও আইসিটি ক্লাব।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/clubs" },
  openGraph: {
    title: "সব ক্লাব | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ক্লাবসমূহ — বিজ্ঞান ক্লাব, বিতর্ক ক্লাব, সাংস্কৃতিক ক্লাব, ক্রীড়া ক্লাব, রোভার স্কাউট ও আইসিটি ক্লাব।",
    url: "https://katiadi-government-college.vercel.app/clubs",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "All Clubs", path: "/clubs" }])} />
      <InnerHero eyebrow="All Clubs" title="সব ক্লাব" subtitle="পড়াশোনার পাশাপাশি সহশিক্ষা কার্যক্রমে অংশ নিন — ক্লাবগুলো শিক্ষার্থীদের প্রতিভা বিকাশের মঞ্চ।" crumbs={[{ label: "Home", href: "/" }, { label: "All Clubs" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CLUBS.map((c) => (
          <article key={c.name} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <Image src={c.image} alt={c.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{c.desc}</p>
              <p className="mt-4 text-xs font-semibold text-[#64748b]">সদস্য হতে কলেজ অফিসে যোগাযোগ করুন।</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="ক্লাবের বিস্তারিত তথ্য শীঘ্রই যুক্ত হচ্ছে" text="প্রতিটি ক্লাবের উপদেষ্টা শিক্ষক, সদস্য তালিকা ও কার্যক্রমের সময়সূচি শীঘ্রই এই পাতায় যুক্ত করা হবে। ক্লাবে যোগ দিতে কলেজ অফিসে যোগাযোগ করুন।" />
    </section>
      </div>
    </>
  );
}
