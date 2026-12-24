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
    <section className="diagonal-texture border-b-[3px] border-[#f59e0b] bg-gradient-to-r from-[#0b2239] via-[#12314e] to-[#1b3a5c]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="font-bold text-[#f59e0b]">›</span>}
              {c.href ? (
                <Link href={c.href} className="transition hover:text-[#fbbf24]">{c.label}</Link>
              ) : (
                <span aria-current="page" className="font-semibold text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <p className="flex items-center gap-2.5 font-display text-xs font-bold uppercase tracking-[0.22em] text-[#fbbf24]">
          <span className="h-[3px] w-8 rounded bg-[#f59e0b]" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[42px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80">{subtitle}</p>}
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
      <p className={`flex items-center gap-2.5 font-display text-xs font-bold uppercase tracking-[0.22em] text-[#b45309] ${center ? "justify-center" : ""}`}>
        <span className="h-[3px] w-8 rounded bg-[#f59e0b]" aria-hidden="true" />
        {eyebrow}
        {center && <span className="h-[3px] w-8 rounded bg-[#f59e0b]" aria-hidden="true" />}
      </p>
      <h2 className="mt-2.5 text-3xl font-bold leading-tight text-[#12314e] sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-[#475569]">{sub}</p>}
    </div>
  );
}

export function PlaceholderBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#cbd5e1] bg-white px-6 py-10 text-center shadow-[0_8px_24px_rgba(18,49,78,0.06)]">
      <svg className="mx-auto h-10 w-10 text-[#94a3b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
      <h3 className="mt-4 text-lg font-bold text-[#12314e]">{title}</h3>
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
    logo: "https://katiadi-government-college.vercel.app/emblem.jpg",
    image: "https://katiadi-government-college.vercel.app/emblem.jpg",
    slogan: "জ্ঞান, শৃঙ্খলা ও নৈতিকতা",
    identifier: [
      { "@type": "PropertyValue", name: "EIIN", value: "110434" },
      { "@type": "PropertyValue", name: "National University College Code", value: "4905" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "কটিয়াদী",
      addressLocality: "কটিয়াদী",
      addressRegion: "কিশোরগঞ্জ",
      postalCode: "2330",
      addressCountry: "BD",
    },
    geo: { "@type": "GeoCoordinates", latitude: 24.24732, longitude: 90.794947 },
    foundingDate: "1968-07-01",
    founder: { "@type": "Person", name: "মোজাফ্‌ফর উদ্দিন আহমদ" },
    telephone: "+8801714637423",
    email: "katiadicollege@yahoo.com",
  };
}
