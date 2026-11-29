/* Generates static content pages for Katiadi Government College.
   Run: node scripts/gen-pages.mjs */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), "app");

const esc = (s) => s.replace(/`/g, "\\`").replace(/\$/g, "\\$");

function sectionJSX(s) {
  switch (s.kind) {
    case "intro":
      return `<div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-[#475569]">
${s.paragraphs.map((p) => `        <p>${esc(p)}</p>`).join("\n")}
      </div>`;
    case "stats":
      return `<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
${s.items.map((it) => `        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <p className="text-3xl font-extrabold text-[#0f2a5a]">${esc(it.value)}</p>
          <p className="mt-1.5 text-sm font-semibold text-[#b45309]">${esc(it.label)}</p>
        </div>`).join("\n")}
      </div>`;
    case "cards":
      return `<div className="grid gap-6 md:grid-cols-3">
${s.items.map((it) => {
  const inner = `${it.badge ? `          <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">${esc(it.badge)}</span>\n` : ""}          <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">${esc(it.title)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">${esc(it.text)}</p>${it.link ? `
          <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">${esc(it.link.label)} →</span>` : ""}`;
  const body = `        <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
${inner}
        </div>`;
  return it.link
    ? `      <Link href="${it.link.href}">${body.replace(/^        /gm, "          ")}
      </Link>`
    : `      ${body}`;
}).join("\n")}
      </div>`;
    case "imageText": {
      const img = `        <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96">
          <Image src={${s.image}} alt="${esc(s.alt)}" fill className="object-cover" />
        </div>`;
      const txt = `        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b45309]">${esc(s.eyebrow)}</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#0f2a5a]">${esc(s.title)}</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#475569]">
${s.paragraphs.map((p) => `            <p>${esc(p)}</p>`).join("\n")}
          </div>
        </div>`;
      return `<div className="grid items-center gap-8 lg:grid-cols-2">
${s.reverse ? txt + "\n" + img : img + "\n" + txt}
      </div>`;
    }
    case "table":
      return `<div className="scroll-x overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-[#0f2a5c] text-white">
${s.headers.map((h) => `              <th className="px-5 py-3.5 font-bold">${esc(h)}</th>`).join("\n")}
            </tr>
          </thead>
          <tbody>
${s.rows.map((r, i) => `            <tr className="${i % 2 ? "bg-[#f8fafc]" : "bg-white"}">
${r.map((c) => `              <td className="px-5 py-3.5 font-medium text-[#475569]">${esc(c)}</td>`).join("\n")}
            </tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;
    case "steps":
      return `<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
${s.items.map((it, i) => `        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-lg font-extrabold text-[#0b2447]">${i + 1}</span>
          <h3 className="mt-4 font-extrabold text-[#0f2a5a]">${esc(it.title)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">${esc(it.text)}</p>
        </div>`).join("\n")}
      </div>`;
    case "list":
      return `<div className="grid gap-4 md:grid-cols-2">
${s.items.map((it) => `        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
          <h3 className="font-extrabold text-[#0f2a5a]">${esc(it.title)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">${esc(it.text)}</p>
        </div>`).join("\n")}
      </div>`;
    case "placeholder":
      return `<PlaceholderBox title="${esc(s.title)}" text="${esc(s.text)}" />`;
    case "cta":
      return `<div className="rounded-2xl bg-gradient-to-r from-[#0b1f4b] via-[#0f2a5c] to-[#09367f] px-8 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold sm:text-3xl">${esc(s.title)}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">${esc(s.text)}</p>
        <Link href="${s.href}" className="mt-6 inline-block rounded-full bg-[#f59e0b] px-7 py-3 text-sm font-bold text-[#0b2447]">${esc(s.label)}</Link>
      </div>`;
    case "noticeList":
      return `<div className="grid gap-5 md:grid-cols-2">
        {NOTICES.map((n) => (
          <Link key={n.slug} href={\`/notices/\${n.slug}\`} className="group rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#0f2a5c] px-3 py-1 text-xs font-bold text-white">{n.no}</span>
              <span className="rounded-full bg-[#e2e8f0] px-3 py-1 text-xs font-bold text-[#0f2a5a]">{n.category}</span>
              {n.isNew && <span className="rounded-full bg-[#059669] px-3 py-1 text-xs font-bold text-white">New</span>}
            </div>
            <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0f2a5a] group-hover:text-[#1d4ed8]">{n.title}</h3>
            <p className="mt-2 text-xs font-semibold text-[#64748b]">প্রকাশ: {n.date}</p>
            <p className="mt-3 text-sm text-[#475569]">বিস্তারিত পড়তে ক্লিক করুন।</p>
          </Link>
        ))}
      </div>`;
    case "galleryGrid":
      return `<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((g) => (
          <figure key={g.title} className="group relative block h-56 overflow-hidden rounded-2xl">
            <Image src={g.image} alt={g.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-4">
              <span className="text-xs font-bold text-[#fbbf24]">{g.cat}</span>
              <span className="block font-extrabold text-white">{g.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>`;
    case "deptCards":
      return `<div className="grid gap-6 md:grid-cols-2">
        {DEPARTMENTS.map((d) => (
          <Link key={d.slug} href={\`/departments/\${d.slug}\`} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <Image src={d.image} alt={d.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{d.level}</span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">{d.name} <span className="text-sm font-semibold text-[#64748b]">({d.nameEn})</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{d.desc}</p>
              <p className="mt-3 text-sm font-bold text-[#15803d]">{d.seats} • {d.affiliated}</p>
              <span className="mt-3 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
            </div>
          </Link>
        ))}
        <Link href="/departments/hsc" className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
          <div className="relative h-44 overflow-hidden">
            <Image src={HSC_CARD.image} alt={HSC_CARD.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{HSC_CARD.level}</span>
          </div>
          <div className="p-6">
            <h3 className="text-lg font-extrabold text-[#0f2a5a]">{HSC_CARD.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{HSC_CARD.desc}</p>
            <p className="mt-3 text-sm font-bold text-[#15803d]">{HSC_CARD.affiliated}</p>
            <span className="mt-3 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
          </div>
        </Link>
      </div>`;
    case "clubCards":
      return `<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CLUBS.map((c) => (
          <article key={c.name} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <Image src={c.image} alt={c.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{c.desc}</p>
              <p className="mt-4 text-xs font-semibold text-[#64748b]">সদস্য হতে কলেজ অফিসে যোগাযোগ করুন।</p>
            </div>
          </article>
        ))}
      </div>`;
    default:
      return "";
  }
}

function pageSource(p) {
  const imports = new Set([
    'import type { Metadata } from "next";',
    'import Link from "next/link";',
    'import Image from "next/image";',
    'import InnerHero, { SectionHead, PlaceholderBox, JsonLd, breadcrumbJsonLd } from "@/components/ui";',
  ]);
  const dataImports = [];
  if (p.sections.some((s) => s.kind === "noticeList")) dataImports.push("NOTICES");
  if (p.sections.some((s) => s.kind === "galleryGrid")) dataImports.push("GALLERY");
  if (p.sections.some((s) => s.kind === "deptCards")) dataImports.push("DEPARTMENTS", "HSC_CARD");
  if (p.sections.some((s) => s.kind === "clubCards")) dataImports.push("CLUBS");
  if (p.sections.some((s) => s.kind === "imageText")) dataImports.push("IMG");
  if (dataImports.length) imports.add(`import { ${[...new Set(dataImports)].join(", ")} } from "@/lib/site";`);

  const crumbs = p.crumbs.map((c) => `{ label: "${esc(c.label)}"${c.href ? `, href: "${c.href}"` : ""} }`).join(", ");
  const bcItems = p.crumbs
    .map((c, i) => `{ name: "${esc(c.label)}", path: "${c.href || p.path}" }`)
    .join(", ");

  const sections = p.sections
    .map((s) => {
      const head = s.head
        ? `      <SectionHead${s.head.center ? " center" : ""} eyebrow="${esc(s.head.eyebrow)}" title="${esc(s.head.title)}"${s.head.sub ? ` sub="${esc(s.head.sub)}"` : ""} />\n`
        : "";
      return `    <section className="py-8">
${head}${sectionJSX(s)}
    </section>`;
    })
    .join("\n\n");

  return `${[...imports].join("\n")}

export const metadata: Metadata = {
  title: "${esc(p.title)}",
  description: "${esc(p.description)}",
  alternates: { canonical: "https://katiadi-government-college.vercel.app${p.path}" },
  openGraph: {
    title: "${esc(p.title)}",
    description: "${esc(p.description)}",
    url: "https://katiadi-government-college.vercel.app${p.path}",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([${bcItems}])} />
      <InnerHero eyebrow="${esc(p.eyebrow)}" title="${esc(p.heroTitle)}"${p.heroSub ? ` subtitle="${esc(p.heroSub)}"` : ""} crumbs={[${crumbs}]} />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
${sections}
      </div>
    </>
  );
}
`;
}

const PAGES = [
  {
    path: "/about",
    title: "আমাদের গল্প | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ইতিহাস — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ।",
    eyebrow: "About Us",
    heroTitle: "আমাদের গল্প",
    heroSub: "১৯৬৮ সাল থেকে কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ হিসেবে শিক্ষা দান করে আসছে কটিয়াদী সরকারি কলেজ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "About" }],
    sections: [
      { kind: "imageText", image: "IMG.campus2", alt: "কলেজ ক্যাম্পাস", eyebrow: "Our Story", title: "১৯৬৮ সালের স্বপ্ন, আজকের বিদ্যাপীঠ",
        paragraphs: [
          "কটিয়াদী উপজেলার বর্তমান পৌরসভা এলাকায় ১৯৬৮ সালে ৭.৭৮ একর জমির ওপর কলেজটি প্রতিষ্ঠা করেন তৎকালীন কটিয়াদী উচ্চ বিদ্যালয়ের প্রধান শিক্ষক মোজাফ্‌ফর উদ্দিন আহমদ।",
          "প্রতিষ্ঠাকালীন সময়ে কটিয়াদী উপজেলার নাম অনুসারেই “কটিয়াদী কলেজ” নামে কলেজটির নামকরণ করা হয়েছিল। পরবর্তীতে কলেজটিকে সরকারিকরণ ও ডিগ্রি কলেজে উন্নীত করা হলে কলেজটি “কটিয়াদী সরকারি ডিগ্রী কলেজ” নামে পরিচিতি পায়। কলেজটির প্রশাসনিক নাম “কটিয়াদী সরকারি কলেজ”।",
          "বর্তমানে কলেজটি কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। কলেজটি মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা এবং জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত।",
        ] },
      { kind: "stats", head: { eyebrow: "At a Glance", title: "এক নজরে কলেজ", center: true }, items: [
        { value: "১৯৬৮", label: "প্রতিষ্ঠাকাল" },
        { value: "৭.৭৮ একর", label: "ক্যাম্পাস" },
        { value: "প্রায় ৩,০০০", label: "শিক্ষার্থী" },
        { value: "১১০৪৩৪", label: "EIIN নম্বর" },
      ] },
      { kind: "cards", head: { eyebrow: "History", title: "ইতিহাসের মাইলফলক", center: true }, items: [
        { badge: "১৯৬৮", title: "প্রতিষ্ঠা", text: "১ জুলাই ১৯৬৮ — মোজাফ্‌ফর উদ্দিন আহমদ ৭.৭৮ একর জমির ওপর কটিয়াদী কলেজ প্রতিষ্ঠা করেন।" },
        { badge: "১৯৭২", title: "ডিগ্রি অধিভুক্তি", text: "ডিগ্রি (পাস) কোর্স জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত হয় — BA, BSS ও BBS কোর্স চালু।" },
        { badge: "২০০০", title: "BSc (পাস) চালু", text: "বিজ্ঞান শাখার ডিগ্রি (পাস) কোর্স BSc চালু হয়, আসন ৩০টি।" },
        { badge: "বর্তমান", title: "সরকারি কলেজ", text: "সরকারিকরণের পর কলেজটি কটিয়াদী সরকারি কলেজ নামে পরিচিত — উপজেলার সর্বোচ্চ বিদ্যাপীঠ।" },
      ] },
      { kind: "cards", head: { eyebrow: "Core Values", title: "আমাদের মূল্যবোধ", center: true }, items: [
        { title: "জ্ঞান", text: "জ্ঞান অর্জনই আমাদের প্রথম লক্ষ্য — পাঠ্যবইয়ের পাশাপাশি জীবনমুখী শিক্ষায় আমরা বিশ্বাসী।" },
        { title: "শৃঙ্খলা", text: "শৃঙ্খলাপূর্ণ পরিবেশে পড়াশোনা — নিয়মিত উপস্থিতি, সময়ানুবর্তিতা ও দায়িত্বশীলতা।" },
        { title: "নৈতিকতা", text: "সৎ, মানবিক ও দেশপ্রেমিক নাগরিক হিসেবে শিক্ষার্থীদের গড়ে তোলাই আমাদের অঙ্গীকার।" },
      ] },
    ],
  },
  {
    path: "/about/principal",
    title: "অধ্যক্ষের বার্তা | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদের বার্তা।",
    eyebrow: "Principal's Message",
    heroTitle: "অধ্যক্ষের বার্তা",
    heroSub: "ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদ, সহকারী অধ্যাপক (নন-ক্যাডার), হিসাববিজ্ঞান বিভাগ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Principal's Message" }],
    sections: [
      { kind: "intro", paragraphs: [
        "প্রিয় শিক্ষার্থীবৃন্দ, কটিয়াদী সরকারি কলেজ ১৯৬৮ সাল থেকে এ অঞ্চলের শিক্ষার্থীদের উচ্চশিক্ষার দ্বার উন্মোচন করে আসছে। আমাদের লক্ষ্য শুধু পরীক্ষায় ভালো ফল নয় — জ্ঞান, শৃঙ্খলা ও নৈতিকতায় একজন সম্পূর্ণ মানুষ হিসেবে তোমাদের গড়ে তোলা।",
        "নিয়মিত ক্লাসে উপস্থিত থাকো, শিক্ষকদের নির্দেশনা মেনে চলো এবং নিজের লক্ষ্য ঠিক রেখে এগিয়ে যাও। কলেজের প্রতিটি শিক্ষক তোমাদের সাফল্যের জন্য পাশে আছেন।",
        "অভিভাবকদের প্রতি অনুরোধ — সন্তানের পড়াশোনার খোঁজ রাখুন, কলেজের সঙ্গে যোগাযোগ রাখুন। শিক্ষার্থী, শিক্ষক ও অভিভাবকের সম্মিলিত প্রচেষ্টাতেই একটি ভালো ফলাফল সম্ভব।",
      ] },
      { kind: "list", head: { eyebrow: "About the Principal", title: "ভারপ্রাপ্ত অধ্যক্ষ সম্পর্কে" }, items: [
        { title: "নাম", text: "মোঃ হারুন আর রশিদ" },
        { title: "পদবি", text: "ভারপ্রাপ্ত অধ্যক্ষ ও সহকারী অধ্যাপক (নন-ক্যাডার)" },
        { title: "বিভাগ", text: "হিসাববিজ্ঞান বিভাগ" },
        { title: "তথ্যসূত্র", text: "কলেজের সরকারি নোটিশ নং ২৫২ (০২/১১/২০২৬) ও নং ২৬০ (১৬/১১/২০২৬) অনুযায়ী।" },
      ] },
    ],
  },
  {
    path: "/about/mission-vision",
    title: "লক্ষ্য ও উদ্দেশ্য | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের লক্ষ্য (Mission) ও উদ্দেশ্য (Vision) — জ্ঞান, শৃঙ্খলা ও নৈতিকতায় শিক্ষার্থীদের গড়ে তোলা।",
    eyebrow: "Mission & Vision",
    heroTitle: "লক্ষ্য ও উদ্দেশ্য",
    heroSub: "জ্ঞান, শৃঙ্খলা ও নৈতিকতায় গড়ে উঠুক প্রতিটি শিক্ষার্থী।",
    crumbs: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Mission & Vision" }],
    sections: [
      { kind: "cards", items: [
        { badge: "Mission", title: "আমাদের লক্ষ্য", text: "কটিয়াদী উপজেলার প্রতিটি শিক্ষার্থীকে মানসম্মত উচ্চশিক্ষা দেওয়া — যাতে তারা জ্ঞান, দক্ষতা ও নৈতিকতায় সমৃদ্ধ হয়ে দেশের সেবায় এগিয়ে আসতে পারে।" },
        { badge: "Vision", title: "আমাদের উদ্দেশ্য", text: "একটি আধুনিক, শৃঙ্খলাপূর্ণ ও শিক্ষার্থীবান্ধব শিক্ষাপ্রতিষ্ঠান হিসেবে কটিয়াদী সরকারি কলেজকে কিশোরগঞ্জ জেলার অন্যতম শ্রেষ্ঠ কলেজে পরিণত করা।" },
      ] },
      { kind: "list", head: { eyebrow: "Our Goals", title: "আমাদের অঙ্গীকার" }, items: [
        { title: "মানসম্মত শিক্ষা", text: "নিয়মিত ক্লাস, অভিজ্ঞ শিক্ষকমণ্ডলী ও শৃঙ্খলাপূর্ণ পরিবেশে পাঠদান।" },
        { title: "নৈতিক শিক্ষা", text: "পাঠ্যবইয়ের পাশাপাশি সততা, শৃঙ্খলা ও মানবিক মূল্যবোধের চর্চা।" },
        { title: "সহশিক্ষা কার্যক্রম", text: "খেলাধুলা, সাংস্কৃতিক অনুষ্ঠান, বিতর্ক ও ক্লাব কার্যক্রমে শিক্ষার্থীদের অংশগ্রহণ।" },
        { title: "অভিভাবক সম্পৃক্ততা", text: "শিক্ষার্থীর অগ্রগতিতে অভিভাবকদের সঙ্গে নিয়মিত যোগাযোগ।" },
      ] },
    ],
  },
  {
    path: "/about/governing-body",
    title: "গভর্নিং বডি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের গভর্নিং বডির সদস্যদের তালিকা।",
    eyebrow: "Governing Body",
    heroTitle: "গভর্নিং বডি",
    heroSub: "কলেজের প্রশাসনিক ও উন্নয়নমূলক সিদ্ধান্তে গভর্নিং বডি গুরুত্বপূর্ণ ভূমিকা পালন করে।",
    crumbs: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Governing Body" }],
    sections: [
      { kind: "placeholder", title: "গভর্নিং বডির তালিকা শীঘ্রই যুক্ত হচ্ছে", text: "গভর্নিং বডির সভাপতি ও সদস্যদের নাম ও পদবি যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে। তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" },
      { kind: "cards", head: { eyebrow: "Roles", title: "গভর্নিং বডির দায়িত্ব" }, items: [
        { title: "সভাপতি", text: "গভর্নিং বডির সভায় সভাপতিত্ব ও কলেজের সার্বিক উন্নয়ন তদারকি।" },
        { title: "সদস্য", text: "শিক্ষক প্রতিনিধি, অভিভাবক প্রতিনিধি ও শিক্ষানুরাগী সদস্যরা কলেজের নীতি নির্ধারণে মতামত দেন।" },
        { title: "সদস্য সচিব", text: "কলেজের অধ্যক্ষ সদস্য সচিব হিসেবে গভর্নিং বডির সিদ্ধান্ত বাস্তবায়ন করেন।" },
      ] },
    ],
  },
  {
    path: "/academic/programs",
    title: "একাডেমিক প্রোগ্রাম | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের একাডেমিক প্রোগ্রাম — উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ) ও ডিগ্রি (পাস) ৪টি কোর্স।",
    eyebrow: "Academic",
    heroTitle: "একাডেমিক প্রোগ্রাম",
    heroSub: "উচ্চ মাধ্যমিক ও জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত ডিগ্রি (পাস) — কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Programs" }],
    sections: [
      { kind: "cards", items: [
        { badge: "উচ্চ মাধ্যমিক", title: "উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ)", text: "মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা অধিভুক্ত। শাখা ও আসনসংখ্যার বিস্তারিত তথ্য শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিস্তারিত দেখুন", href: "/departments/hsc" } },
        { badge: "ডিগ্রি (পাস)", title: "ডিগ্রি (পাস) — ৪টি কোর্স", text: "জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত। BA, BSS, BBS ও BSc (পাস) — মোট ৩৮০ আসন।", link: { label: "বিভাগ দেখুন", href: "/departments" } },
        { badge: "লাইব্রেরি", title: "লাইব্রেরি ও পাঠাগার", text: "পড়াশোনা ও গবেষণার জন্য কলেজ লাইব্রেরি।", link: { label: "লাইব্রেরি দেখুন", href: "/library" } },
      ] },
      { kind: "table", head: { eyebrow: "Degree Programs", title: "ডিগ্রি (পাস) কোর্সের তালিকা" }, headers: ["কোর্স", "আসন", "অধিভুক্ত"], rows: [
        ["বি.এ. (পাস) — B.A. (Pass)", "২৫০", "১৯৭২"],
        ["বি.এস.এস. (পাস) — B.S.S. (Pass)", "৬০", "১৯৭২"],
        ["বি.বি.এস. (পাস) — B.B.S. (Pass)", "৪০", "১৯৭২"],
        ["বি.এসসি. (পাস) — B.Sc. (Pass)", "৩০", "২০০০"],
      ] },
      { kind: "list", head: { eyebrow: "Program Details", title: "প্রোগ্রাম সম্পর্কে" }, items: [
        { title: "উচ্চ মাধ্যমিক", text: "একাদশ ও দ্বাদশ শ্রেণি — ঢাকা শিক্ষা বোর্ডের পাঠ্যক্রম অনুযায়ী পাঠদান ও পরীক্ষা।" },
        { title: "ডিগ্রি (পাস)", text: "তিন বছর মেয়াদি স্নাতক (পাস) কোর্স — জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম ও পরীক্ষা পদ্ধতি অনুযায়ী।" },
        { title: "ভর্তি", text: "একাদশ শ্রেণির ভর্তি বোর্ডের কেন্দ্রীয় প্রক্রিয়ায়; ডিগ্রি (পাস) ভর্তি জাতীয় বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি অনুযায়ী।" },
        { title: "পরীক্ষা", text: "অভ্যন্তরীণ পরীক্ষা কলেজে এবং চূড়ান্ত পরীক্ষা বোর্ড / জাতীয় বিশ্ববিদ্যালয়ের অধীনে অনুষ্ঠিত হয়।" },
      ] },
    ],
  },
  {
    path: "/academic/class-routine",
    title: "ক্লাস রুটিন | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ক্লাস রুটিন — শ্রেণি ও শাখা অনুযায়ী সাপ্তাহিক ক্লাসের সময়সূচি।",
    eyebrow: "Academic",
    heroTitle: "ক্লাস রুটিন",
    heroSub: "শ্রেণি ও শাখা অনুযায়ী সাপ্তাহিক ক্লাসের সময়সূচি।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Class Routine" }],
    sections: [
      { kind: "placeholder", title: "২০২৬ শিক্ষাবর্ষের ক্লাস রুটিন শীঘ্রই যুক্ত হচ্ছে", text: "শ্রেণি ও শাখাভিত্তিক ক্লাস রুটিন চূড়ান্ত হলে এই পাতায় প্রকাশ করা হবে। আপাতত রুটিন সংক্রান্ত তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" },
      { kind: "list", head: { eyebrow: "Instructions", title: "শিক্ষার্থীদের জন্য নির্দেশনা" }, items: [
        { title: "সময়মতো উপস্থিতি", text: "প্রতিটি ক্লাসে নির্ধারিত সময়ে উপস্থিত থাকা বাধ্যতামূলক।" },
        { title: "রুটিন পরিবর্তন", text: "রুটিনে কোনো পরিবর্তন হলে নোটিশ বোর্ডে জানিয়ে দেওয়া হবে।" },
        { title: "অনুপস্থিতি", text: "অনুপস্থিতির ক্ষেত্রে শ্রেণি শিক্ষকের অনুমতি নিতে হবে।" },
      ] },
    ],
  },
  {
    path: "/academic/exam-routine",
    title: "পরীক্ষার রুটিন | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের পরীক্ষার রুটিন — অভ্যন্তরীণ ও চূড়ান্ত পরীক্ষার সময়সূচি।",
    eyebrow: "Academic",
    heroTitle: "পরীক্ষার রুটিন",
    heroSub: "অভ্যন্তরীণ ও চূড়ান্ত পরীক্ষার সময়সূচি।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Exam Routine" }],
    sections: [
      { kind: "placeholder", title: "পরীক্ষার রুটিন শীঘ্রই যুক্ত হচ্ছে", text: "আসন্ন পরীক্ষার রুটিন প্রকাশিত হলে এই পাতায় যুক্ত করা হবে। পরীক্ষা সংক্রান্ত সর্বশেষ তথ্যের জন্য নোটিশ বোর্ড দেখুন।" },
      { kind: "cards", head: { eyebrow: "Exam Instructions", title: "পরীক্ষার নির্দেশনা" }, items: [
        { title: "প্রবেশপত্র", text: "পরীক্ষায় অংশ নিতে প্রবেশপত্র সঙ্গে আনতে হবে।" },
        { title: "সময়", text: "পরীক্ষা শুরুর অন্তত ৩০ মিনিট আগে হলে উপস্থিত থাকতে হবে।" },
        { title: "শৃঙ্খলা", text: "পরীক্ষার হলে মোবাইল ফোন ও অননুমোদিত উপকরণ নিষিদ্ধ।" },
      ] },
    ],
  },
  {
    path: "/academic/syllabus",
    title: "সিলেবাস | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের সিলেবাস — উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যক্রম।",
    eyebrow: "Academic",
    heroTitle: "সিলেবাস",
    heroSub: "উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যক্রম।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Syllabus" }],
    sections: [
      { kind: "cards", items: [
        { badge: "ডিগ্রি (পাস)", title: "বি.এ. (পাস)", text: "জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ২৫০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিভাগ দেখুন", href: "/departments/ba-pass" } },
        { badge: "ডিগ্রি (পাস)", title: "বি.এস.এস. (পাস)", text: "জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৬০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিভাগ দেখুন", href: "/departments/bss-pass" } },
        { badge: "ডিগ্রি (পাস)", title: "বি.বি.এস. (পাস)", text: "জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৪০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিভাগ দেখুন", href: "/departments/bbs-pass" } },
        { badge: "ডিগ্রি (পাস)", title: "বি.এসসি. (পাস)", text: "জাতীয় বিশ্ববিদ্যালয়ের পাঠ্যক্রম অনুযায়ী — ৩০ আসন। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিভাগ দেখুন", href: "/departments/bsc-pass" } },
        { badge: "উচ্চ মাধ্যমিক", title: "উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ)", text: "ঢাকা শিক্ষা বোর্ডের পাঠ্যক্রম অনুযায়ী। বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে।", link: { label: "বিস্তারিত দেখুন", href: "/departments/hsc" } },
      ] },
      { kind: "placeholder", title: "বিস্তারিত সিলেবাস শীঘ্রই যুক্ত হচ্ছে", text: "প্রতিটি কোর্সের বিষয়ভিত্তিক বিস্তারিত সিলেবাস পিডিএফ আকারে ডাউনলোডের জন্য শীঘ্রই এই পাতায় যুক্ত করা হবে।" },
    ],
  },
  {
    path: "/academic/calendar",
    title: "একাডেমিক ক্যালেন্ডার | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের একাডেমিক ক্যালেন্ডার — মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা।",
    eyebrow: "Academic",
    heroTitle: "একাডেমিক ক্যালেন্ডার",
    heroSub: "মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Academic", href: "/academic/programs" }, { label: "Academic Calendar" }],
    sections: [
      { kind: "placeholder", title: "২০২৬ শিক্ষাবর্ষের একাডেমিক ক্যালেন্ডার শীঘ্রই যুক্ত হচ্ছে", text: "মাসভিত্তিক পরীক্ষা, ছুটি ও অনুষ্ঠানের তালিকা চূড়ান্ত হলে এই পাতায় প্রকাশ করা হবে।" },
      { kind: "cards", items: [
        { title: "জানুয়ারি – জুন", text: "শিক্ষাবর্ষের প্রথমার্ধ — ভর্তি, ক্লাস শুরু ও প্রথম সাময়িক পরীক্ষা। বিস্তারিত শীঘ্রই যুক্ত হচ্ছে।" },
        { title: "জুলাই – ডিসেম্বর", text: "শিক্ষাবর্ষের দ্বিতীয়ার্ধ — বার্ষিক পরীক্ষা, ফলাফল ও বার্ষিক অনুষ্ঠান। বিস্তারিত শীঘ্রই যুক্ত হচ্ছে।" },
        { title: "ছুটির তালিকা", text: "সরকারি ছুটি ও কলেজের নির্ধারিত ছুটির তালিকা শীঘ্রই যুক্ত হচ্ছে।" },
      ] },
    ],
  },
  {
    path: "/admission",
    title: "ভর্তি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজে ভর্তি — একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির প্রক্রিয়া, যোগ্যতা, প্রয়োজনীয় কাগজপত্র ও ফি।",
    eyebrow: "Admission",
    heroTitle: "ভর্তি তথ্য",
    heroSub: "একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির প্রক্রিয়া, যোগ্যতা, তারিখ ও ফি — সব তথ্য এক জায়গায়।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Admission" }],
    sections: [
      { kind: "steps", head: { eyebrow: "How to Apply", title: "ভর্তির প্রক্রিয়া — ৫ ধাপে", center: true }, items: [
        { title: "বিজ্ঞপ্তি দেখুন", text: "ভর্তির বিজ্ঞপ্তি নোটিশ বোর্ড ও বোর্ড/জাতীয় বিশ্ববিদ্যালয়ের ওয়েবসাইটে প্রকাশিত হয়।" },
        { title: "অনলাইনে আবেদন", text: "একাদশ শ্রেণির জন্য বোর্ডের কেন্দ্রীয় পদ্ধতিতে, ডিগ্রির জন্য জাতীয় বিশ্ববিদ্যালয়ের পোর্টালে আবেদন করুন।" },
        { title: "মেধাতালিকা", text: "মেধাতালিকা প্রকাশের পর নির্বাচিত শিক্ষার্থীদের তালিকা নোটিশ বোর্ডে দেওয়া হয়।" },
        { title: "ফি জমা", text: "নির্ধারিত সময়ের মধ্যে ভর্তি ফি জমা দিয়ে ভর্তি নিশ্চিত করুন।" },
        { title: "কাগজপত্র জমা", text: "প্রয়োজনীয় কাগজপত্র কলেজ অফিসে জমা দিয়ে ভর্তি সম্পন্ন করুন।" },
      ] },
      { kind: "list", head: { eyebrow: "Eligibility & Dates", title: "যোগ্যতা ও গুরুত্বপূর্ণ তারিখ" }, items: [
        { title: "যোগ্যতা", text: "একাদশ শ্রেণিতে ভর্তির জন্য এসএসসি/সমমান পরীক্ষায় উত্তীর্ণ হতে হবে। ডিগ্রি (পাস) ভর্তির জন্য এইচএসসি/সমমান পরীক্ষায় উত্তীর্ণ হতে হবে। বিস্তারিত যোগ্যতা ভর্তি বিজ্ঞপ্তিতে উল্লেখ থাকে।" },
        { title: "গুরুত্বপূর্ণ তারিখ", text: "ভর্তির আবেদনের সময়সূচি বোর্ড ও জাতীয় বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি অনুযায়ী নির্ধারিত হয়। সর্বশেষ তারিখের জন্য নোটিশ বোর্ড দেখুন।" },
        { title: "প্রয়োজনীয় কাগজপত্র", text: "এসএসসি/এইচএসসি পরীক্ষার ট্রান্সক্রিপ্ট ও সনদপত্রের কপি, জন্ম নিবন্ধন, পাসপোর্ট সাইজের ছবি ও অভিভাবকের জাতীয় পরিচয়পত্রের কপি।" },
        { title: "যোগাযোগ", text: "ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন — ফোন: ০১৭১৪৬৩৭৪২৩।" },
      ] },
      { kind: "table", head: { eyebrow: "Fee Structure", title: "ফি কাঠামো (যাচাই করা তথ্য)" }, headers: ["খাত", "পরিমাণ"], rows: [
        ["ডিগ্রি (পাস) ১ম বর্ষ সেশন ফি — BA / BSS / BSc", "২,৭৯৫ টাকা"],
        ["ডিগ্রি (পাস) ১ম বর্ষ সেশন ফি — BBS", "২,৬৯৫ টাকা"],
      ] },
      { kind: "placeholder", title: "অন্যান্য ফি শীঘ্রই যুক্ত হচ্ছে", text: "ভর্তি ফি ও অন্যান্য ফির বিস্তারিত তালিকা ভর্তি বিজ্ঞপ্তি প্রকাশের পর এই পাতায় যুক্ত করা হবে। উপরের সেশন ফি কলেজের সরকারি নোটিশ নং ২৬০ (১৬/১১/২০২৬) অনুযায়ী।" },
      { kind: "cta", title: "ভর্তির আবেদন করতে প্রস্তুত?", text: "অনলাইন আবেদন ফরম পূরণ করুন অথবা কলেজ অফিসে যোগাযোগ করুন।", href: "/admission/apply", label: "Apply Online" },
    ],
  },
  {
    path: "/clubs",
    title: "সব ক্লাব | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ক্লাবসমূহ — বিজ্ঞান ক্লাব, বিতর্ক ক্লাব, সাংস্কৃতিক ক্লাব, ক্রীড়া ক্লাব, রোভার স্কাউট ও আইসিটি ক্লাব।",
    eyebrow: "All Clubs",
    heroTitle: "সব ক্লাব",
    heroSub: "পড়াশোনার পাশাপাশি সহশিক্ষা কার্যক্রমে অংশ নিন — ক্লাবগুলো শিক্ষার্থীদের প্রতিভা বিকাশের মঞ্চ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "All Clubs" }],
    sections: [
      { kind: "clubCards" },
      { kind: "placeholder", title: "ক্লাবের বিস্তারিত তথ্য শীঘ্রই যুক্ত হচ্ছে", text: "প্রতিটি ক্লাবের উপদেষ্টা শিক্ষক, সদস্য তালিকা ও কার্যক্রমের সময়সূচি শীঘ্রই এই পাতায় যুক্ত করা হবে। ক্লাবে যোগ দিতে কলেজ অফিসে যোগাযোগ করুন।" },
    ],
  },
  {
    path: "/teachers",
    title: "শিক্ষক ও কর্মচারী | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের শিক্ষকমণ্ডলী ও কর্মচারীদের তালিকা।",
    eyebrow: "Teachers & Staffs",
    heroTitle: "শিক্ষক ও কর্মচারী",
    heroSub: "অভিজ্ঞ শিক্ষকমণ্ডলী ও নিবেদিতপ্রাণ কর্মচারীবৃন্দ — কলেজের প্রাণ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Teachers & Staffs" }],
    sections: [
      { kind: "cards", head: { eyebrow: "Leadership", title: "কলেজ প্রশাসন" }, items: [
        { badge: "ভারপ্রাপ্ত অধ্যক্ষ", title: "মোঃ হারুন আর রশিদ", text: "সহকারী অধ্যাপক (নন-ক্যাডার), হিসাববিজ্ঞান বিভাগ। কলেজের সরকারি নোটিশ অনুযায়ী ভারপ্রাপ্ত অধ্যক্ষ হিসেবে দায়িত্ব পালন করছেন।" },
      ] },
      { kind: "placeholder", title: "শিক্ষকদের পূর্ণ তালিকা শীঘ্রই যুক্ত হচ্ছে", text: "সব বিভাগের শিক্ষকদের নাম, পদবি ও বিভাগ যাচাই করে শীঘ্রই এই পাতায় যুক্ত করা হবে।" },
      { kind: "cards", head: { eyebrow: "Departments", title: "বিভাগভিত্তিক শিক্ষক" }, items: [
        { title: "হিসাববিজ্ঞান বিভাগ", text: "শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।" },
        { title: "মানবিক বিভাগ", text: "শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।" },
        { title: "বিজ্ঞান বিভাগ", text: "শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।" },
        { title: "ব্যবসায় শিক্ষা বিভাগ", text: "শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে।" },
      ] },
    ],
  },
  {
    path: "/library",
    title: "লাইব্রেরি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের লাইব্রেরি — বই, জার্নাল ও শান্ত পরিবেশে পড়াশোনার ঠিকানা।",
    eyebrow: "Library",
    heroTitle: "কলেজ লাইব্রেরি",
    heroSub: "জ্ঞানের ভান্ডার — বই, জার্নাল ও শান্ত পরিবেশে পড়াশোনার নির্ভরযোগ্য ঠিকানা।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Library" }],
    sections: [
      { kind: "imageText", image: "IMG.library", alt: "কলেজ লাইব্রেরি", eyebrow: "Our Library", title: "পড়াশোনার নির্ভরযোগ্য ঠিকানা",
        paragraphs: [
          "কটিয়াদী সরকারি কলেজের লাইব্রেরিতে পাঠ্যবইয়ের পাশাপাশি সাহিত্য, ইতিহাস, বিজ্ঞানসহ বিভিন্ন বিষয়ের বই রয়েছে। শিক্ষার্থীরা কলেজ চলাকালীন সময়ে লাইব্রেরিতে বসে পড়াশোনা করতে পারে।",
          "লাইব্রেরির বইয়ের সংখ্যা, খোলার সময় ও সদস্য হওয়ার নিয়ম শীঘ্রই এই পাতায় যুক্ত করা হবে।",
        ] },
      { kind: "cards", head: { eyebrow: "Features", title: "লাইব্রেরির সুবিধা", center: true }, items: [
        { title: "পাঠ্যবই সংগ্রহ", text: "উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) কোর্সের পাঠ্যবই ও সহায়ক বই।" },
        { title: "শান্ত পরিবেশ", text: "মনোযোগ দিয়ে পড়াশোনার জন্য শান্ত ও পরিচ্ছন্ন পরিবেশ।" },
        { title: "জার্নাল ও ম্যাগাজিন", text: "শিক্ষামূলক জার্নাল ও ম্যাগাজিন পড়ার সুযোগ।" },
      ] },
      { kind: "placeholder", title: "একাডেমিক ফাইল শীঘ্রই যুক্ত হচ্ছে", text: "সিলেবাস, রুটিন ও অন্যান্য একাডেমিক ফাইলের ডাউনলোড লিংক শীঘ্রই এই পাতায় যুক্ত করা হবে।" },
    ],
  },
  {
    path: "/departments",
    title: "বিভাগসমূহ | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের বিভাগসমূহ — ডিগ্রি (পাস) ৪টি কোর্স ও উচ্চ মাধ্যমিক প্রোগ্রাম।",
    eyebrow: "Departments",
    heroTitle: "বিভাগসমূহ",
    heroSub: "ডিগ্রি (পাস) ৪টি কোর্স ও উচ্চ মাধ্যমিক প্রোগ্রাম — প্রতিটি বিভাগের বিস্তারিত দেখুন।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Departments" }],
    sections: [
      { kind: "deptCards" },
    ],
  },
  {
    path: "/gallery",
    title: "গ্যালারি | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের গ্যালারি — ক্যাম্পাস, শ্রেণিকক্ষ, লাইব্রেরি, ক্রীড়া ও অনুষ্ঠানের ছবি।",
    eyebrow: "Gallery",
    heroTitle: "ক্যাম্পাস গ্যালারি",
    heroSub: "ক্যাম্পাস জীবনের নানা মুহূর্ত — ছবিতে কটিয়াদী সরকারি কলেজ।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Gallery" }],
    sections: [
      { kind: "galleryGrid" },
      { kind: "placeholder", title: "কলেজের আসল ছবি শীঘ্রই যুক্ত হচ্ছে", text: "এই গ্যালারির ছবিগুলো মানানসই প্রতীকী ছবি। কলেজের আসল ক্যাম্পাসের ছবি পাওয়া গেলে এখানে যুক্ত করা হবে।" },
    ],
  },
  {
    path: "/notices",
    title: "নোটিশ বোর্ড | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের নোটিশ বোর্ড — ভর্তি, পরীক্ষা, বৃত্তি ও অন্যান্য সরকারি নোটিশ।",
    eyebrow: "Notice Board",
    heroTitle: "নোটিশ বোর্ড",
    heroSub: "কলেজের সব সরকারি নোটিশ — ভর্তি, পরীক্ষা, বৃত্তি ও অন্যান্য।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Notice Board" }],
    sections: [
      { kind: "noticeList" },
      { kind: "placeholder", title: "আরও নোটিশ শীঘ্রই যুক্ত হচ্ছে", text: "নতুন নোটিশ প্রকাশিত হলে এই পাতায় যুক্ত করা হবে। জরুরি তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।" },
    ],
  },
  {
    path: "/downloads",
    title: "ডাউনলোড | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের ডাউনলোড — ভর্তি ফরম, রুটিন, সিলেবাস ও অন্যান্য ফাইল।",
    eyebrow: "Downloads",
    heroTitle: "ডাউনলোড",
    heroSub: "ভর্তি ফরম, রুটিন, সিলেবাস ও অন্যান্য প্রয়োজনীয় ফাইল।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Downloads" }],
    sections: [
      { kind: "placeholder", title: "ডাউনলোড ফাইল শীঘ্রই যুক্ত হচ্ছে", text: "ভর্তি ফরম, ক্লাস রুটিন, পরীক্ষার রুটিন, সিলেবাস ও অন্যান্য ফাইলের ডাউনলোড লিংক শীঘ্রই এই পাতায় যুক্ত করা হবে।" },
      { kind: "cards", head: { eyebrow: "Categories", title: "যেসব ফাইল আসছে" }, items: [
        { title: "ভর্তি ফরম", text: "একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির আবেদন ফরম।" },
        { title: "রুটিন", text: "ক্লাস রুটিন ও পরীক্ষার রুটিনের পিডিএফ।" },
        { title: "সিলেবাস", text: "কোর্সভিত্তিক সিলেবাসের পিডিএফ।" },
      ] },
    ],
  },
  {
    path: "/alumni",
    title: "প্রাক্তন শিক্ষার্থী | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা — সাবেক আইজিপি ও সাংসদ নূর মোহাম্মদসহ গর্বিত প্রাক্তনরা।",
    eyebrow: "Alumni",
    heroTitle: "প্রাক্তন শিক্ষার্থী",
    heroSub: "কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা দেশের বিভিন্ন ক্ষেত্রে সাফল্যের সঙ্গে কাজ করছেন।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Alumni" }],
    sections: [
      { kind: "cards", items: [
        { badge: "সাবেক আইজিপি ও সাংসদ", title: "নূর মোহাম্মদ", text: "বাংলাদেশ পুলিশের সাবেক মহাপরিদর্শক (আইজিপি) এবং কিশোরগঞ্জ-২ আসনের সাবেক সংসদ সদস্য।", link: { label: "বিস্তারিত পড়ুন", href: "/blog/nur-mohammad-alumnus" } },
      ] },
      { kind: "placeholder", title: "আরও প্রাক্তন শিক্ষার্থীর তথ্য শীঘ্রই যুক্ত হচ্ছে", text: "আরও প্রাক্তন শিক্ষার্থীর তথ্য সংগ্রহের কাজ চলছে। আপনি প্রাক্তন শিক্ষার্থী হলে কলেজ অফিসে যোগাযোগ করে আপনার তথ্য যুক্ত করতে পারেন।" },
    ],
  },
  {
    path: "/blog",
    title: "খবর ও লেখা | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের খবর ও লেখা — কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের গল্প।",
    eyebrow: "News & Articles",
    heroTitle: "খবর ও লেখা",
    heroSub: "কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের গল্প — সব লেখা এক জায়গায়।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Blog" }],
    sections: [
      { kind: "intro", paragraphs: ["কটিয়াদী সরকারি কলেজের ইতিহাস, ভর্তি তথ্য ও প্রাক্তন শিক্ষার্থীদের নিয়ে লেখা নিচে দেওয়া হলো। নতুন লেখা প্রকাশিত হলে এখানে যুক্ত করা হবে।"] },
    ],
  },
  {
    path: "/staff-portal",
    title: "স্টাফ পোর্টাল | কটিয়াদী সরকারি কলেজ",
    description: "কটিয়াদী সরকারি কলেজের স্টাফ পোর্টাল — শিক্ষক ও কর্মচারীদের জন্য।",
    eyebrow: "Staff Portal",
    heroTitle: "স্টাফ পোর্টাল",
    heroSub: "শিক্ষক ও কর্মচারীদের জন্য নির্ধারিত পোর্টাল।",
    crumbs: [{ label: "Home", href: "/" }, { label: "Teachers & Staffs", href: "/teachers" }, { label: "Staff Portal" }],
    sections: [
      { kind: "placeholder", title: "স্টাফ পোর্টাল শীঘ্রই আসছে", text: "শিক্ষক ও কর্মচারীদের জন্য স্টাফ পোর্টালের কাজ চলছে। পোর্টাল চালু হলে হাজিরা, নোটিশ ও অন্যান্য সুবিধা এখানে পাওয়া যাবে। আপাতত প্রয়োজনে কলেজ অফিসে যোগাযোগ করুন।" },
      { kind: "cards", head: { eyebrow: "Coming Soon", title: "যেসব সুবিধা আসছে" }, items: [
        { title: "হাজিরা ব্যবস্থা", text: "শিক্ষক ও কর্মচারীদের অনলাইন হাজিরা।" },
        { title: "নোটিশ", text: "অভ্যন্তরীণ নোটিশ ও নির্দেশনা।" },
        { title: "ছুটির আবেদন", text: "অনলাইনে ছুটির আবেদন ও অনুমোদন।" },
      ] },
    ],
  },
];

let count = 0;
for (const p of PAGES) {
  const dir = path.join(ROOT, p.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "page.tsx"), pageSource(p));
  count++;
  console.log("wrote", p.path);
}
console.log(`done: ${count} pages`);
