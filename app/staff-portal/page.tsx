import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "স্টাফ পোর্টাল | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের স্টাফ পোর্টাল — শিক্ষক ও কর্মচারীদের জন্য।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/staff-portal" },
  openGraph: {
    title: "স্টাফ পোর্টাল | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের স্টাফ পোর্টাল — শিক্ষক ও কর্মচারীদের জন্য।",
    url: "https://katiadi-government-college.vercel.app/staff-portal",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Teachers & Staffs", path: "/teachers" }, { name: "Staff Portal", path: "/staff-portal" }])} />
      <InnerHero eyebrow="Staff Portal" title="স্টাফ পোর্টাল" subtitle="শিক্ষক ও কর্মচারীদের জন্য নির্ধারিত পোর্টাল।" crumbs={[{ label: "Home", href: "/" }, { label: "Teachers & Staffs", href: "/teachers" }, { label: "Staff Portal" }]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
    <section className="py-8">
<PlaceholderBox title="স্টাফ পোর্টাল শীঘ্রই আসছে" text="শিক্ষক ও কর্মচারীদের জন্য স্টাফ পোর্টালের কাজ চলছে। পোর্টাল চালু হলে হাজিরা, নোটিশ ও অন্যান্য সুবিধা এখানে পাওয়া যাবে। আপাতত প্রয়োজনে কলেজ অফিসে যোগাযোগ করুন।" />
    </section>

    <section className="py-8">
      <SectionHead eyebrow="Coming Soon" title="যেসব সুবিধা আসছে" />
<div className="grid gap-6 md:grid-cols-3">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">হাজিরা ব্যবস্থা</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">শিক্ষক ও কর্মচারীদের অনলাইন হাজিরা।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">নোটিশ</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">অভ্যন্তরীণ নোটিশ ও নির্দেশনা।</p>
        </div>
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">ছুটির আবেদন</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">অনলাইনে ছুটির আবেদন ও অনুমোদন।</p>
        </div>
      </div>
    </section>
      </div>
    </>
  );
}
