import type { Metadata } from "next";
import InnerHero, { JsonLd, breadcrumbJsonLd, PlaceholderBox } from "@/components/ui";
import ResultsSearch from "@/components/ResultsSearch";

export const metadata: Metadata = {
  title: "ফলাফল | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের পরীক্ষার ফলাফল অনুসন্ধান করুন — Student ID, শ্রেণি ও পরীক্ষা দিয়ে।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/academic/results" },
  openGraph: {
    title: "ফলাফল | কটিয়াদী সরকারি কলেজ",
    description: "পরীক্ষার ফলাফল অনুসন্ধান — Student ID, শ্রেণি ও পরীক্ষা দিয়ে।",
    url: "https://katiadi-government-college.vercel.app/academic/results",
  },
};

export default function ResultsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Academic", path: "/academic/programs" },
        { name: "Results", path: "/academic/results" },
      ])} />
      <InnerHero
        eyebrow="Academic"
        title="ফলাফল"
        subtitle="পরীক্ষার ফলাফল অনুসন্ধান করুন — Student ID, শ্রেণি ও পরীক্ষা দিয়ে।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Results" }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <ResultsSearch />
        <div className="mt-10">
          <h2 className="mb-6 text-2xl font-extrabold text-[#0f2a5a]">ফলাফল আর্কাইভ</h2>
          <PlaceholderBox title="ফলাফল আর্কাইভ শীঘ্রই যুক্ত হচ্ছে" text="পূর্ববর্তী বছরের পরীক্ষার ফলাফলের আর্কাইভ যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে। বোর্ড ও জাতীয় বিশ্ববিদ্যালয়ের ফলাফল সংশ্লিষ্ট কর্তৃপক্ষের ওয়েবসাইটে পাওয়া যায়।" />
        </div>
      </div>
    </>
  );
}
