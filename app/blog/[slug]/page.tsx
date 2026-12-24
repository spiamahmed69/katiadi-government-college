import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { POSTS } from "@/lib/site";

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return { title: "লেখা পাওয়া যায়নি", robots: { index: false, follow: true } };
  return pageMeta({
    title: `${p.title} | কটিয়াদী সরকারি কলেজ`,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    image: p.image,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = POSTS.filter((x) => x.slug !== slug).slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    datePublished: "2026-11-30",
    author: { "@type": "Organization", name: "কটিয়াদী সরকারি কলেজ" },
    publisher: { "@type": "Organization", name: "কটিয়াদী সরকারি কলেজ" },
    image: p.image,
    description: p.excerpt,
    inLanguage: "bn-BD",
    mainEntityOfPage: `https://katiadi-government-college.vercel.app/blog/${p.slug}`,
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: p.title, path: `/blog/${p.slug}` },
      ])} />
      <InnerHero
        eyebrow={p.category}
        title={p.title}
        subtitle={`${p.date} • ${p.author}`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: p.title }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
              <Image src={p.image} alt={p.title} fill className="object-cover" />
            </div>
            <div className="mt-8 space-y-4 rounded-2xl bg-white p-6 text-[15px] leading-relaxed text-[#475569] shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
              {p.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>
          <aside>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h2 className="text-lg font-extrabold text-[#12314e]">আরও লেখা</h2>
              <div className="mt-4 space-y-4">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex gap-3">
                    <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={r.image} alt={r.title} fill className="object-cover" />
                    </span>
                    <span>
                      <span className="text-sm font-bold leading-snug text-[#12314e] group-hover:text-[#1b4f9c]">{r.title}</span>
                      <span className="mt-1 block text-xs text-[#64748b]">{r.date} • {r.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/blog" className="mt-5 inline-block text-sm font-bold text-[#1b4f9c] hover:underline">
                সব লেখা দেখুন →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
