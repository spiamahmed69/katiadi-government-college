import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { NOTICES, SITE } from "@/lib/site";

export async function generateStaticParams() {
  return NOTICES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = NOTICES.find((x) => x.slug === slug);
  if (!n) return { title: "নোটিশ পাওয়া যায়নি", robots: { index: false, follow: true } };
  return pageMeta({
    title: `${n.title} | কটিয়াদী সরকারি কলেজ`,
    description: `${n.no}, ${n.date} — ${n.title}। কটিয়াদী সরকারি কলেজ (EIIN ১১০৪৩৪) এর সরকারি নোটিশ।`,
    path: `/notices/${n.slug}`,
    type: "article",
  });
}

export default async function NoticeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = NOTICES.find((x) => x.slug === slug);
  if (!n) notFound();
  const related = NOTICES.filter((x) => x.slug !== slug);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: n.title,
        description: `${n.no}, ${n.date} — ${n.title}`,
        inLanguage: "bn-BD",
        author: { "@type": "Organization", name: "কটিয়াদী সরকারি কলেজ" },
        publisher: { "@type": "Organization", name: "কটিয়াদী সরকারি কলেজ" },
        mainEntityOfPage: `https://katiadi-government-college.vercel.app/notices/${n.slug}`,
      }} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Notice Board", path: "/notices" },
        { name: n.title, path: `/notices/${n.slug}` },
      ])} />
      <InnerHero
        eyebrow={n.no}
        title={n.title}
        subtitle={`প্রকাশ: ${n.date} • বিভাগ: ${n.category}`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Notice Board", href: "/notices" }, { label: n.title }]}
      />
      <div className="mx-auto grid max-w-[1280px] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3">
        {/* Main article card */}
        <article className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] sm:p-8 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#12314e] px-3 py-1 text-xs font-bold text-white">{n.no}</span>
            <span className="rounded-full bg-[#e2e8f0] px-3 py-1 text-xs font-bold text-[#12314e]">{n.category}</span>
            {n.isNew && <span className="rounded-full bg-[#059669] px-3 py-1 text-xs font-bold text-white">New</span>}
            <span className="text-xs font-semibold text-[#64748b]">{n.date}</span>
          </div>
          <h2 className="mt-5 text-2xl font-extrabold leading-snug text-[#12314e] sm:text-3xl">{n.title}</h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#475569]">
            {n.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-8 border-t border-[#e2e8f0] pt-4 text-xs text-[#64748b]">
            সূত্র: কটিয়াদী সরকারি কলেজের সরকারি নোটিশ। নোটিশের মূল কপি কলেজ অফিসে সংরক্ষিত আছে।
          </p>
        </article>

        {/* Notice Support sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-[#12314e] p-6 text-white shadow-md">
            <h2 className="text-lg font-extrabold">Notice Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              এই নোটিশ সম্পর্কে কোনো প্রশ্ন থাকলে কলেজ অফিসে যোগাযোগ করুন।
            </p>
            <p className="mt-4 text-sm font-bold">ফোন: {SITE.phone}</p>
            <p className="mt-1 break-all text-sm">ইমেইল: {SITE.email}</p>
            <p className="mt-1 text-sm">{SITE.address}</p>
            <Link href="/contact" className="mt-5 inline-block rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b2239]">
              যোগাযোগ করুন
            </Link>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
            <h2 className="text-lg font-extrabold text-[#12314e]">Related Notices</h2>
            <div className="mt-4 space-y-3">
              {related.length === 0 ? (
                <p className="text-sm text-[#64748b]">আপাতত আর কোনো নোটিশ নেই। নতুন নোটিশ প্রকাশিত হলে এখানে দেখানো হবে।</p>
              ) : (
                related.map((r) => (
                  <Link key={r.slug} href={`/notices/${r.slug}`} className="block rounded-xl p-3 transition hover:bg-[#f8fafc]">
                    <span className="text-sm font-bold leading-snug text-[#12314e]">{r.title}</span>
                    <span className="mt-1 block text-xs text-[#64748b]">{r.no} • {r.date}</span>
                  </Link>
                ))
              )}
              <Link href="/notices" className="block pt-2 text-sm font-bold text-[#1b4f9c] hover:underline">
                সব নোটিশ দেখুন →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
