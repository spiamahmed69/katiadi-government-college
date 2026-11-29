import type { Metadata } from "next";
import Link from "next/link";
import InnerHero, { SectionHead, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "ডেভেলপার | SP Siam Ahmed — কটিয়াদী সরকারি কলেজ",
  description:
    "কটিয়াদী সরকারি কলেজের ওয়েবসাইট তৈরি করেছেন SP Siam Ahmed — ফুল স্ট্যাক ওয়েব ডেভেলপার, Nlith Agency-র CEO এবং এই কলেজের শিক্ষার্থী।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/developer" },
  openGraph: {
    title: "ডেভেলপার | SP Siam Ahmed — কটিয়াদী সরকারি কলেজ",
    description:
      "কটিয়াদী সরকারি কলেজের ওয়েবসাইট তৈরি করেছেন SP Siam Ahmed — ফুল স্ট্যাক ওয়েব ডেভেলপার, Nlith Agency-র CEO এবং এই কলেজের শিক্ষার্থী।",
    url: "https://katiadi-government-college.vercel.app/developer",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "SP Siam Ahmed",
  alternateName: "Md Siam",
  jobTitle: "Full Stack Web Developer",
  description:
    "Full Stack Web Developer, CEO of Nlith Agency, and a student of Katiadi Government College. Developer of this website.",
  url: "https://sp-siam-ahmed.netlify.app/",
  worksFor: {
    "@type": "Organization",
    name: "Nlith Agency",
    url: "https://nlith-agency.netlify.app/",
  },
  affiliation: {
    "@type": "EducationalOrganization",
    name: "Katiadi Government College",
  },
  knowsAbout: ["Web Development", "Next.js", "React", "SEO"],
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Developer", path: "/developer" }])} />
      <JsonLd data={personJsonLd} />
      <InnerHero
        eyebrow="Developer"
        title="ডেভেলপার"
        subtitle="এই ওয়েবসাইটটি তৈরি করেছেন কটিয়াদী সরকারি কলেজের শিক্ষার্থী SP Siam Ahmed।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Developer" }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <section className="py-8">
          <div className="grid items-start gap-8 lg:grid-cols-5">
            <div className="rounded-2xl bg-white p-8 text-center shadow-md ring-1 ring-[#e2e8f0] lg:col-span-2">
              <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[#0b2447] text-4xl font-extrabold text-[#f59e0b]">
                SP
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0f2a5a]">SP Siam Ahmed</h2>
              <p className="mt-1 text-sm font-semibold text-[#475569]">মোঃ সিয়াম</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="rounded-full bg-[#eef4fa] px-3 py-1 text-xs font-bold text-[#0f2a5a]">Full Stack Web Developer</span>
                <span className="rounded-full bg-[#eef4fa] px-3 py-1 text-xs font-bold text-[#0f2a5a]">CEO, Nlith Agency</span>
                <span className="rounded-full bg-[#eef4fa] px-3 py-1 text-xs font-bold text-[#0f2a5a]">শিক্ষার্থী, কটিয়াদী সরকারি কলেজ</span>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="https://sp-siam-ahmed.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b2447] transition hover:brightness-105"
                >
                  পোর্টফোলিও দেখুন
                </a>
                <a
                  href="https://nlith-agency.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#0f2a5a] px-5 py-2.5 text-sm font-bold text-[#0f2a5a] transition hover:bg-[#0f2a5a] hover:text-white"
                >
                  Nlith Agency
                </a>
              </div>
            </div>
            <div className="lg:col-span-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b45309]">About the Developer</p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#0f2a5a]">
                কলেজের নিজের ছাত্রের হাতে তৈরি এই ওয়েবসাইট
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#475569]">
                <p>
                  SP Siam Ahmed (মোঃ সিয়াম) কটিয়াদী সরকারি কলেজের একজন শিক্ষার্থী এবং একজন ফুল স্ট্যাক ওয়েব
                  ডেভেলপার। কলেজের এই অফিসিয়াল ওয়েবসাইটটি তিনি নিজে ডিজাইন ও তৈরি করেছেন — যাতে কলেজের ভর্তি,
                  নোটিশ, রুটিন, ফলাফলসহ সব তথ্য শিক্ষার্থী ও অভিভাবকরা সহজে খুঁজে পান।
                </p>
                <p>
                  তিনি Nlith Agency-র প্রতিষ্ঠাতা ও CEO। ওয়েবসাইট তৈরি, ডিজাইন ও SEO নিয়ে কাজ করেন। এই সাইটে
                  কলেজের শুধু যাচাই করা সত্য তথ্য ব্যবহার করা হয়েছে; যে তথ্য এখনো যাচাই হয়নি, সেখানে স্পষ্টভাবে
                  &ldquo;তথ্য শীঘ্রই যুক্ত হচ্ছে&rdquo; লেখা আছে।
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8">
          <SectionHead center eyebrow="About This Website" title="এই ওয়েবসাইট সম্পর্কে" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">Next.js দিয়ে তৈরি</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                প্রতিটা পেজ আলাদা আসল পেজ হিসেবে বানানো হয়েছে, যাতে Google প্রতিটা পেজ, নোটিশ ও লেখা আলাদা করে
                খুঁজে পায়।
              </p>
            </div>
            <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">প্রতিটি পেজে SEO</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                প্রতিটা পেজের নিজের শিরোনাম, বিবরণ, canonical লিংক ও schema আছে; sitemap ও robots.txt সহ সম্পূর্ণ
                সাইট Google-এর জন্য প্রস্তুত।
              </p>
            </div>
            <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">যাচাই করা তথ্য</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                কলেজের ইতিহাস, EIIN, কোর্স, আসনসংখ্যা ও নোটিশ — সবই যাচাই করা উৎস থেকে নেওয়া। ভুয়া তথ্য বা ভুয়া
                পরিসংখ্যান এই সাইটে নেই।
              </p>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="rounded-2xl bg-[#0b2447] px-6 py-10 text-center text-white shadow-md sm:px-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f59e0b]">Project by Nlith Agency</p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">ওয়েবসাইট বা ডিজাইন দরকার?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Nlith Agency ওয়েবসাইট, ডিজাইন ও ডিজিটাল সেবা দিয়ে থাকে। বিস্তারিত জানতে এজেন্সির ওয়েবসাইট দেখুন।
            </p>
            <a
              href="https://nlith-agency.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#0b2447] transition hover:brightness-105"
            >
              Nlith Agency দেখুন
            </a>
          </div>
        </section>
        <p className="pb-4 text-center text-sm text-[#64748b]">
          <Link href="/" className="font-bold text-[#0f2a5a] hover:text-[#f59e0b]">
            ← হোমপেজে ফিরুন
          </Link>
        </p>
      </div>
    </>
  );
}
