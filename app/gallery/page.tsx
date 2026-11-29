import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { GALLERY } from "@/lib/site";

export const metadata: Metadata = {
  title: "গ্যালারি | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের গ্যালারি — ক্যাম্পাস, শ্রেণিকক্ষ, লাইব্রেরি, ক্রীড়া ও অনুষ্ঠানের ছবি।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/gallery" },
  openGraph: {
    title: "গ্যালারি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের গ্যালারি — ক্যাম্পাস, শ্রেণিকক্ষ, লাইব্রেরি, ক্রীড়া ও অনুষ্ঠানের ছবি।",
    url: "https://katiadi-government-college.vercel.app/gallery",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])} />
      <InnerHero eyebrow="Gallery" title="ক্যাম্পাস গ্যালারি" subtitle="ক্যাম্পাস জীবনের নানা মুহূর্ত — ছবিতে কটিয়াদী সরকারি কলেজ।" crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((g) => (
          <figure key={g.title} className="group relative block h-56 overflow-hidden rounded-2xl">
            <Image src={g.image} alt={g.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-4">
              <span className="text-xs font-bold text-[#fbbf24]">{g.cat}</span>
              <span className="block font-extrabold text-white">{g.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>

    <section className="py-8">
<PlaceholderBox title="কলেজের আসল ছবি শীঘ্রই যুক্ত হচ্ছে" text="এই গ্যালারির ছবিগুলো মানানসই প্রতীকী ছবি। কলেজের আসল ক্যাম্পাসের ছবি পাওয়া গেলে এখানে যুক্ত করা হবে।" />
    </section>
      </div>
    </>
  );
}
