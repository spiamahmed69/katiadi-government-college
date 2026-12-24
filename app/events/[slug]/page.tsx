import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import InnerHero, { JsonLd, breadcrumbJsonLd, PlaceholderBox } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { EVENTS } from "@/lib/site";

export async function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.slug === slug);
  if (!e) return { title: "ইভেন্ট পাওয়া যায়নি", robots: { index: false, follow: true } };
  return pageMeta({
    title: `${e.title} | কটিয়াদী সরকারি কলেজ`,
    description: `${e.desc} কটিয়াদী সরকারি কলেজ, EIIN ১১০৪৩৪।`,
    path: `/events/${e.slug}`,
    image: e.image,
  });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.slug === slug);
  if (!e) notFound();
  const others = EVENTS.filter((x) => x.slug !== slug);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Event",
        name: e.title,
        description: e.desc,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: "কটিয়াদী সরকারি কলেজ",
          address: "কটিয়াদী, কিশোরগঞ্জ, ঢাকা ২৩৩০, বাংলাদেশ",
        },
        organizer: { "@type": "Organization", name: "কটিয়াদী সরকারি কলেজ" },
        url: `https://katiadi-government-college.vercel.app/events/${e.slug}`,
      }} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Events", path: "/events" },
        { name: e.title, path: `/events/${e.slug}` },
      ])} />
      <InnerHero
        eyebrow="Event"
        title={e.title}
        subtitle={e.dateLabel}
        crumbs={[{ label: "Home", href: "/" }, { label: "Events", href: "/events" }, { label: e.title }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
              <Image src={e.image} alt={e.title} fill className="object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-[#059669] px-3 py-1 text-xs font-bold text-white">Upcoming</span>
            </div>
            <div className="mt-6 rounded-2xl bg-white p-6 text-[15px] leading-relaxed text-[#475569] shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
              <p>{e.desc}</p>
              <p className="mt-4">
                <span className="font-bold text-[#12314e]">তারিখ: </span>
                {e.dateLabel}। বিস্তারিত সময়সূচি ঘোষণা হলে নোটিশ বোর্ডে জানিয়ে দেওয়া হবে।
              </p>
            </div>
            <div className="mt-6">
              <PlaceholderBox title="বিস্তারিত সময়সূচি শীঘ্রই ঘোষণা করা হবে" text="এই ইভেন্টের সঠিক তারিখ, সময় ও স্থান ঘোষণা হলে এই পাতায় যুক্ত করা হবে।" />
            </div>
          </div>
          <aside>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h2 className="text-lg font-extrabold text-[#12314e]">অন্যান্য ইভেন্ট</h2>
              <div className="mt-4 space-y-3">
                {others.map((o) => (
                  <Link key={o.slug} href={`/events/${o.slug}`} className="block rounded-xl p-3 transition hover:bg-[#f8fafc]">
                    <span className="text-sm font-bold text-[#12314e]">{o.title}</span>
                    <span className="mt-0.5 block text-xs text-[#64748b]">{o.dateLabel}</span>
                  </Link>
                ))}
              </div>
              <Link href="/events" className="mt-4 inline-block text-sm font-bold text-[#1b4f9c] hover:underline">
                সব ইভেন্ট দেখুন →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
