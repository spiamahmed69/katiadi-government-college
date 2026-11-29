import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { JsonLd, breadcrumbJsonLd, PlaceholderBox } from "@/components/ui";
import { POSTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "খবর ও লেখা | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের খবর ও লেখা — কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের গল্প।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/blog" },
  openGraph: {
    title: "খবর ও লেখা | কটিয়াদী সরকারি কলেজ",
    description: "কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের গল্প।",
    url: "https://katiadi-government-college.vercel.app/blog",
  },
};

export default function BlogPage() {
  const [featured, ...rest] = POSTS;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <InnerHero
        eyebrow="News & Articles"
        title="খবর ও লেখা"
        subtitle="কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের গল্প — সব লেখা এক জায়গায়।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        {/* Featured */}
        <Link href={`/blog/${featured.slug}`} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:shadow-xl md:flex-row">
          <div className="relative h-64 w-full overflow-hidden md:h-auto md:w-[40%]">
            <Image src={featured.image} alt={featured.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
          </div>
          <div className="flex-1 p-6 sm:p-8">
            <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{featured.category}</span>
            <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#0f2a5a] group-hover:text-[#1d4ed8] sm:text-3xl">{featured.title}</h2>
            <p className="mt-2 text-xs font-semibold text-[#64748b]">{featured.date} • {featured.author}</p>
            <p className="mt-4 leading-relaxed text-[#475569]">{featured.excerpt}</p>
            <span className="mt-5 inline-block text-sm font-bold text-[#1d4ed8]">পুরো লেখা পড়ুন →</span>
          </div>
        </Link>

        {/* Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <Image src={p.image} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{p.category}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold leading-snug text-[#0f2a5a] group-hover:text-[#1d4ed8]">{p.title}</h3>
                <p className="mt-2 text-xs font-semibold text-[#64748b]">{p.date} • {p.author}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <PlaceholderBox title="নতুন লেখা শীঘ্রই আসছে" text="কলেজের নতুন খবর ও লেখা প্রকাশিত হলে এই পাতায় যুক্ত করা হবে।" />
        </div>
      </div>
    </>
  );
}
