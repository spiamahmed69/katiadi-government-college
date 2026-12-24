import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import InnerHero, { JsonLd, breadcrumbJsonLd, PlaceholderBox } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { DEPARTMENTS, HSC_CARD } from "@/lib/site";

type Dept = (typeof DEPARTMENTS)[number] | typeof HSC_CARD;

function getDept(slug: string): Dept | undefined {
  if (slug === "hsc") return HSC_CARD;
  return DEPARTMENTS.find((d) => d.slug === slug);
}

export async function generateStaticParams() {
  return [...DEPARTMENTS.map((d) => ({ slug: d.slug })), { slug: "hsc" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDept(slug);
  if (!d) return { title: "বিভাগ পাওয়া যায়নি", robots: { index: false, follow: true } };
  return pageMeta({
    title: `${d.name} (${d.nameEn}) | কটিয়াদী সরকারি কলেজ`,
    description: `${d.desc} আসন: ${d.seats}। কটিয়াদী সরকারি কলেজ, EIIN ১১০৪৩৪।`,
    path: `/departments/${slug}`,
    image: d.image,
  });
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDept(slug);
  if (!d) notFound();
  const others = [...DEPARTMENTS, HSC_CARD].filter((x) => x.slug !== slug);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: `${d.name} (${d.nameEn})`,
        description: d.desc,
        inLanguage: "bn-BD",
        provider: {
          "@type": "CollegeOrUniversity",
          name: "কটিয়াদী সরকারি কলেজ",
          url: "https://katiadi-government-college.vercel.app",
        },
        url: `https://katiadi-government-college.vercel.app/departments/${slug}`,
      }} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Departments", path: "/departments" },
        { name: d.name, path: `/departments/${slug}` },
      ])} />
      <InnerHero
        eyebrow={d.level}
        title={d.name}
        subtitle={d.nameEn}
        crumbs={[{ label: "Home", href: "/" }, { label: "Departments", href: "/departments" }, { label: d.name }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
              <Image src={d.image} alt={d.name} fill className="object-cover" />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { label: "পর্যায়", value: d.level },
                { label: "আসন", value: d.seats },
                { label: "অধিভুক্তি", value: d.affiliated },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-5 text-center shadow-md ring-1 ring-[#e2e8f0]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">{s.label}</p>
                  <p className="mt-1.5 text-sm font-bold leading-snug text-[#12314e]">{s.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4 rounded-2xl bg-white p-6 text-[15px] leading-relaxed text-[#475569] shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
              <p>{d.desc}</p>
              <p>
                ভর্তি সংক্রান্ত তথ্যের জন্য ভর্তি পাতা ও নোটিশ বোর্ড দেখুন। এই কোর্সের বিস্তারিত সিলেবাস ও শিক্ষকদের তালিকা শীঘ্রই যুক্ত করা হবে।
              </p>
            </div>
            <div className="mt-6">
              <PlaceholderBox title="বিস্তারিত তথ্য শীঘ্রই যুক্ত হচ্ছে" text="এই বিভাগের শিক্ষকদের তালিকা, সিলেবাস ও ক্লাস রুটিন যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে।" />
            </div>
          </div>
          <aside>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h2 className="text-lg font-extrabold text-[#12314e]">অন্যান্য বিভাগ</h2>
              <div className="mt-4 space-y-3">
                {others.map((o) => (
                  <Link key={o.slug} href={`/departments/${o.slug}`} className="block rounded-xl p-3 transition hover:bg-[#f8fafc]">
                    <span className="text-sm font-bold text-[#12314e]">{o.name}</span>
                    <span className="mt-0.5 block text-xs text-[#64748b]">{o.level} • {o.seats}</span>
                  </Link>
                ))}
              </div>
              <Link href="/departments" className="mt-4 inline-block text-sm font-bold text-[#1b4f9c] hover:underline">
                সব বিভাগ দেখুন →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
