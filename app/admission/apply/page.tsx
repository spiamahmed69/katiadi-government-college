import type { Metadata } from "next";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "অনলাইনে আবেদন করুন | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজে ভর্তির অনলাইন আবেদন ফরম — একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির জন্য।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/admission/apply" },
  openGraph: {
    title: "অনলাইনে আবেদন করুন | কটিয়াদী সরকারি কলেজ",
    description: "ভর্তির অনলাইন আবেদন ফরম — একাদশ শ্রেণি ও ডিগ্রি (পাস)।",
    url: "https://katiadi-government-college.vercel.app/admission/apply",
  },
};

export default function ApplyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Admission", path: "/admission" },
        { name: "Apply Online", path: "/admission/apply" },
      ])} />
      <InnerHero
        eyebrow="Admission"
        title="অনলাইনে আবেদন করুন"
        subtitle="ভর্তির আবেদন ফরম — একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির জন্য।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Admission", href: "/admission" }, { label: "Apply Online" }]}
      />
      <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-6">
        <div className="mb-6 rounded-2xl border border-[#fbbf24] bg-[#fffbeb] px-5 py-4 text-sm leading-relaxed text-[#92400e]">
          <strong>গুরুত্বপূর্ণ:</strong> অনলাইন আবেদন ব্যবস্থা শীঘ্রই চালু হচ্ছে। আপাতত এই ফরমটি তথ্য সংগ্রহের নমুনা হিসেবে দেওয়া আছে — জমা দেওয়া আবেদন এখনো কলেজ অফিসে পৌঁছাবে না। ভর্তির জন্য বোর্ড / জাতীয় বিশ্ববিদ্যালয়ের নির্ধারিত পদ্ধতিতে আবেদন করুন অথবা কলেজ অফিসে যোগাযোগ করুন।
        </div>
        <ApplyForm />
      </div>
    </>
  );
}
