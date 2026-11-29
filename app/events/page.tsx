import type { Metadata } from "next";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import EventsTabs from "@/components/EventsTabs";

export const metadata: Metadata = {
  title: "ইভেন্টসমূহ | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের ইভেন্টসমূহ — বার্ষিক ক্রীড়া প্রতিযোগিতা, বিজ্ঞান মেলা ও সাংস্কৃতিক অনুষ্ঠান।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/events" },
  openGraph: {
    title: "ইভেন্টসমূহ | কটিয়াদী সরকারি কলেজ",
    description: "আসন্ন ও অতীত অনুষ্ঠান — ক্রীড়া, বিজ্ঞান মেলা, সাংস্কৃতিক অনুষ্ঠান।",
    url: "https://katiadi-government-college.vercel.app/events",
  },
};

export default function EventsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Events", path: "/events" }])} />
      <InnerHero
        eyebrow="Events"
        title="ইভেন্টসমূহ"
        subtitle="কলেজের আসন্ন ও অতীত অনুষ্ঠান — ক্রীড়া, বিজ্ঞান মেলা, সাংস্কৃতিক অনুষ্ঠান।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <EventsTabs />
      </div>
    </>
  );
}
