import Link from "next/link";

export default function InnerHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-gradient-to-r from-[#0b1f4b] via-[#0f2a5c] to-[#09367f]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-white/40">/</span>}
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#fbbf24]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  center,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b45309]">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#0f2a5a] sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-[#475569]">{sub}</p>}
    </div>
  );
}

export function PlaceholderBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-6 py-10 text-center">
      <svg className="mx-auto h-10 w-10 text-[#94a3b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
      <h3 className="mt-4 text-lg font-bold text-[#0f2a5a]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#64748b]">{text}</p>
    </div>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `https://katiadi-government-college.vercel.app${it.path}`,
    })),
  };
}

export function collegeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: "কটিয়াদী সরকারি কলেজ",
    alternateName: "Katiadi Government College",
    url: "https://katiadi-government-college.vercel.app",
    address: {
      "@type": "PostalAddress",
      streetAddress: "কটিয়াদী",
      addressLocality: "কটিয়াদী",
      addressRegion: "কিশোরগঞ্জ",
      postalCode: "২৩৩০",
      addressCountry: "BD",
    },
    foundingDate: "1968-07-01",
    telephone: "+8801714637423",
    email: "katiadicollege@yahoo.com",
  };
}
