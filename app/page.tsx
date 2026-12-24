import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";
import { SectionHead, JsonLd, collegeJsonLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { NOTICES, EVENTS, DEPARTMENTS, GALLERY, SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
  description:
    "কটিয়াদী সরকারি কলেজ — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪, কটিয়াদী, কিশোরগঞ্জ। নোটিশ, ভর্তি, ফলাফল ও রুটিন।",
  path: "/",
});

const CARD =
  "rounded-2xl ring-1 ring-[#e2e8f0] bg-white shadow-[0_10px_30px_rgba(18,49,78,0.08)]";

/* ---------- small SVG icons (no emoji) ---------- */
const I = {
  book: "M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 4h5v8l-2.5-1.5L6 12V4z",
  scale: "M12 3v18M5 21h14M12 6l-5 0 5 0 5 0M7 6l-2.5 6a3.5 3.5 0 0 0 5 0L7 6zm10 0l-2.5 6a3.5 3.5 0 0 0 5 0L17 6z",
  briefcase: "M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-10-2h4v2h-4V5z",
  flask: "M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7.5 15h9",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm13 10v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  grad: "M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2V18c0 1.7 3.1 3 7 3s7-1.3 7-3v-4.8l-7 3.8-7-3.8z",
  seat: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
  calendar: "M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5z",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm-3.5 1.5L7 22l5-3 5 3-1.5-5.5",
  result: "M9 12l2 2 4-4M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z",
  clock: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm0-14v6l4 2",
  download: "M12 3v12m0 0l-4-4m4 4l4-4M4 19h16",
  megaphone: "M3 11v3l4 .5V10.5L3 11zm4-.5v4l11 4.5v-13L7 10.5zm11-4.5v13a1 1 0 0 1-1.4.9L7 16.5v-9L16.6 3.1A1 1 0 0 1 18 4v2zM7 15.5V20a2 2 0 0 0 4 0v-3.2",
  external: "M14 4h6v6M20 4L10 14M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3",
  phone: "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z",
  mail: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  pin: "M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  lock: "M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-6h-1V7a5 5 0 0 0-10 0v4H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-9-4a3 3 0 0 1 6 0v4H9V7z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
  shield: "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1.2 13.6l5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3z",
  star: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z",
  land: "M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3L2 9h20L12 3z",
  edit: "M3 17.2V21h3.8L17.9 9.9l-3.8-3.8L3 17.2zM20.7 7.1a1 1 0 0 0 0-1.4l-2.4-2.4a1 1 0 0 0-1.4 0l-1.8 1.8 3.8 3.8 1.8-1.8z",
};

function Icon({ d, className = "h-6 w-6" }: { d: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const DEGREE_ICONS = [I.book, I.users, I.briefcase, I.flask];

const STATS = [
  { icon: I.users, value: "প্রায় ৩,০০০", label: "শিক্ষার্থী" },
  { icon: I.grad, value: "৪টি", label: "ডিগ্রি (পাস) কোর্স" },
  { icon: I.seat, value: "৩৮০", label: "ডিগ্রি আসন" },
  { icon: I.calendar, value: "১৯৬৮", label: "প্রতিষ্ঠাকাল" },
];

const QUICK_SERVICES = [
  { icon: I.result, label: "ফলাফল", sub: "পরীক্ষার ফলাফল দেখুন", href: "/academic/results", chip: "bg-emerald-100 text-emerald-700" },
  { icon: I.clock, label: "ক্লাস রুটিন", sub: "সাপ্তাহিক ক্লাসের সময়সূচি", href: "/academic/class-routine", chip: "bg-sky-100 text-sky-700" },
  { icon: I.book, label: "সিলেবাস", sub: "পাঠ্যক্রম ও সিলেবাস", href: "/academic/syllabus", chip: "bg-amber-100 text-amber-700" },
  { icon: I.download, label: "ডাউনলোড", sub: "ফরম ও প্রয়োজনীয় ফাইল", href: "/downloads", chip: "bg-rose-100 text-rose-700" },
];

const IMPORTANT_LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "ভর্তি তথ্য", href: "/admission" },
  { label: "ফলাফল", href: "/academic/results" },
  { label: "নোটিশ বোর্ড", href: "/notices" },
  { label: "ডাউনলোড", href: "/downloads" },
  { label: "জাতীয় বিশ্ববিদ্যালয়", href: "https://www.nu.ac.bd", external: true },
  { label: "ঢাকা শিক্ষা বোর্ড", href: "https://dhakaeducationboard.gov.bd", external: true },
];

const QUICK_ACCESS = [
  { icon: I.lock, label: "লগইন", href: "/login", chip: "bg-sky-100 text-sky-700" },
  { icon: I.users, label: "স্টাফ পোর্টাল", href: "/staff-portal", chip: "bg-emerald-100 text-emerald-700" },
  { icon: I.result, label: "ফলাফল", href: "/academic/results", chip: "bg-amber-100 text-amber-700" },
  { icon: I.clock, label: "রুটিন", href: "/academic/class-routine", chip: "bg-rose-100 text-rose-700" },
  { icon: I.download, label: "ডাউনলোড", href: "/downloads", chip: "bg-teal-100 text-teal-700" },
  { icon: I.edit, label: "অনলাইন আবেদন", href: "/admission/apply", chip: "bg-indigo-100 text-indigo-700" },
];

const MILESTONES = [
  { badge: "১৯৬৮", icon: I.land, metric: "প্রতিষ্ঠা", caption: "১ জুলাই ১৯৬৮ — প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ" },
  { badge: "ডিগ্রি", icon: I.seat, metric: "৩৮০ আসন", caption: "BA, BSS, BBS ও BSc (পাস) — জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত" },
  { badge: "প্রাক্তন", icon: I.star, metric: "নূর মোহাম্মদ", caption: "সাবেক আইজিপি ও কিশোরগঞ্জ-২ আসনের সাবেক সাংসদ" },
  { badge: "ক্যাম্পাস", icon: I.pin, metric: "৭.৭৮ একর", caption: "কটিয়াদী পৌরসভা এলাকায় বিস্তৃত ক্যাম্পাস" },
];

const INTEGRITY_LINKS = [
  { label: "জাতীয় শুদ্ধাচার কৌশল — মন্ত্রিপরিষদ বিভাগ", href: "https://cabinet.gov.bd" },
  { label: "দুর্নীতি দমন কমিশন (দুদক)", href: "https://www.acc.org.bd" },
  { label: "শিক্ষা মন্ত্রণালয়", href: "https://moedu.gov.bd" },
  { label: "তথ্য অধিকার — তথ্য কমিশন", href: "https://infocom.gov.bd" },
];

const BOARDS = [
  { label: "ঢাকা শিক্ষা বোর্ড", href: "https://dhakaeducationboard.gov.bd" },
  { label: "রাজশাহী শিক্ষা বোর্ড", href: "https://rajshahieducationboard.gov.bd" },
  { label: "কুমিল্লা শিক্ষা বোর্ড", href: "https://comillaboard.gov.bd" },
  { label: "যশোর শিক্ষা বোর্ড", href: "https://jessoreboard.gov.bd" },
  { label: "চট্টগ্রাম শিক্ষা বোর্ড", href: "https://bise-ctg.gov.bd" },
  { label: "বরিশাল শিক্ষা বোর্ড", href: "https://barisalboard.gov.bd" },
  { label: "সিলেট শিক্ষা বোর্ড", href: "https://sylhetboard.gov.bd" },
  { label: "দিনাজপুর শিক্ষা বোর্ড", href: "https://dinajpureducationboard.gov.bd" },
  { label: "ময়মনসিংহ শিক্ষা বোর্ড", href: "https://mymensingheducationboard.gov.bd" },
  { label: "মাদ্রাসা শিক্ষা বোর্ড", href: "https://bmeb.gov.bd" },
  { label: "কারিগরি শিক্ষা বোর্ড", href: "https://bteb.gov.bd" },
  { label: "জাতীয় বিশ্ববিদ্যালয়", href: "https://www.nu.ac.bd" },
];

const HOTLINES = [
  { num: "৩৩৩", label: "সরকারি তথ্য ও সেবা" },
  { num: "৯৯৯", label: "জরুরি সেবা (পুলিশ, ফায়ার, অ্যাম্বুলেন্স)" },
  { num: "১০৯", label: "নারী ও শিশু নির্যাতন প্রতিরোধ" },
  { num: "১০৬", label: "দুদক হটলাইন" },
  { num: "১০৯০", label: "দুর্যোগের আগাম বার্তা" },
  { num: "১০৯৮", label: "শিশু সহায়তা" },
];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const bnNum = (n: number) => String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const BN_WEEKDAYS = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];

/* Current-month calendar, computed on the server (Bangladesh time).
   connection() makes this a request-time (dynamic) hole inside the
   otherwise static homepage, as Cache Components requires. */
async function MonthCalendar() {
  await connection();
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      <p className="text-center text-lg font-bold text-[#12314e]">
        {BN_MONTHS[month]} {bnNum(year)}
      </p>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[13px]">
        {BN_WEEKDAYS.map((d) => (
          <span key={d} className="py-1.5 font-bold text-[#b45309]">{d}</span>
        ))}
        {cells.map((day, i) =>
          day === null ? (
            <span key={i} />
          ) : (
            <span
              key={i}
              aria-current={day === today ? "date" : undefined}
              className={`rounded-lg py-1.5 ${
                day === today
                  ? "bg-[#f59e0b] font-bold text-[#0b2239] ring-2 ring-[#b45309] shadow-[0_4px_12px_rgba(245,158,11,0.55)]"
                  : "text-[#475569] hover:bg-[#f1f5f9]"
              }`}
            >
              {bnNum(day)}
            </span>
          )
        )}
      </div>
      <p className="mt-3 text-center text-xs text-[#94a3b8]">আজ: {bnNum(today)} {BN_MONTHS[month]} {bnNum(year)}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={collegeJsonLd()} />
      <HeroCarousel />

      {/* b) Degree course cards */}
      <section aria-label="ডিগ্রি কোর্সসমূহ" className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DEPARTMENTS.map((d, i) => (
            <Link
              key={d.slug}
              href={`/departments/${d.slug}`}
              className={`${CARD} group border-t-[3px] border-t-[#f59e0b] px-4 py-7 text-center transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(18,49,78,0.14)]`}
            >
              <Icon d={DEGREE_ICONS[i]} className="mx-auto h-12 w-12 text-[#12314e] transition group-hover:text-[#b45309]" />
              <h2 className="mt-4 font-display text-base font-bold uppercase tracking-wide text-[#12314e] sm:text-lg">
                {d.nameEn.replace(" (Pass)", "")}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#475569]">{d.name}</p>
              <p className="mt-0.5 text-[13px] text-[#94a3b8]">{d.seats}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* c) Notice ticker */}
      <section aria-label="সর্বশেষ নোটিশ" className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6">
        <div className={`${CARD} flex items-stretch overflow-hidden`}>
          <span className="flex shrink-0 items-center gap-2 bg-[#dc2626] px-3.5 py-3 font-display text-xs font-bold uppercase tracking-wider text-white sm:px-5 sm:text-sm">
            <Icon d={I.megaphone} className="h-4 w-4" />
            Notice
          </span>
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <div className="ticker-track flex h-full w-max items-center whitespace-nowrap">
              {[0, 1].map((n) => (
                <span key={n} className="flex items-center" aria-hidden={n === 1}>
                  {NOTICES.map((nt) => (
                    <Link
                      key={n + nt.slug}
                      href={`/notices/${nt.slug}`}
                      tabIndex={n === 1 ? -1 : undefined}
                      className="mx-7 inline-block py-3 text-sm font-semibold text-[#12314e] transition hover:text-[#b45309]"
                    >
                      <span className="mr-2 font-bold text-[#f59e0b]">›</span>
                      {nt.title}
                      <span className="ml-2 text-xs font-medium text-[#94a3b8]">({nt.date})</span>
                    </Link>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* d) Stats band */}
      <section aria-label="কলেজ পরিসংখ্যান" className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6">
        <div className="diagonal-texture grid grid-cols-2 gap-y-8 rounded-2xl bg-[#12314e] px-4 py-9 shadow-[0_10px_30px_rgba(18,49,78,0.25)] lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b]/15 ring-1 ring-[#f59e0b]/50">
                <Icon d={s.icon} className="h-6 w-6 text-[#fbbf24]" />
              </span>
              <p className="mt-3 text-2xl font-bold text-white sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* e) Quick service tiles */}
      <section aria-label="দ্রুত সেবা" className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {QUICK_SERVICES.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className={`${CARD} group flex items-center gap-3.5 px-4 py-5 transition hover:-translate-y-0.5 hover:border-[#f59e0b]/60`}
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${q.chip}`}>
                <Icon d={q.icon} className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-[#12314e] group-hover:text-[#b45309]">{q.label}</span>
                <span className="block truncate text-[13px] text-[#94a3b8]">{q.sub}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* f) Notice Board + Important Links */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6 lg:col-span-2`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-[#12314e]">
                <Icon d={I.megaphone} className="h-6 w-6 text-[#b45309]" />
                নোটিশ বোর্ড
              </h2>
              <Link href="/notices" className="rounded-full bg-[#f59e0b] px-4 py-1.5 text-[13px] font-bold text-[#0b2239] transition hover:brightness-105">
                সব নোটিশ
              </Link>
            </div>
            <ul className="mt-5 divide-y divide-[#e2e8f0]">
              {NOTICES.map((n) => (
                <li key={n.slug} className="py-4 first:pt-1">
                  <Link href={`/notices/${n.slug}`} className="group block">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-bold leading-snug text-[#12314e] group-hover:text-[#b45309]">{n.title}</span>
                      {n.isNew && (
                        <span className="rounded-full bg-[#dc2626] px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wide text-white">New</span>
                      )}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-3 text-[13px] text-[#94a3b8]">
                      <span>{n.date}</span>
                      <span aria-hidden="true">•</span>
                      <span>{n.no}</span>
                      <span aria-hidden="true">•</span>
                      <span>{n.category}</span>
                      <span className="font-display font-semibold text-[#b45309]">Read More ›</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[13px] text-[#94a3b8]">সর্বশেষ সরকারি নোটিশ উপরে দেখানো হয়েছে। নতুন নোটিশ প্রকাশিত হলে এখানে যুক্ত হবে।</p>
          </div>

          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <h2 className="text-2xl font-bold text-[#12314e]">গুরুত্বপূর্ণ লিংক</h2>
            <ul className="mt-4 divide-y divide-[#e2e8f0]">
              {IMPORTANT_LINKS.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 text-[15px] font-semibold text-[#12314e] transition hover:text-[#b45309]">
                      <span className="font-bold text-[#f59e0b]">›</span>
                      {l.label}
                      <Icon d={I.external} className="ml-auto h-3.5 w-3.5 text-[#94a3b8]" />
                    </a>
                  ) : (
                    <Link href={l.href} className="flex items-center gap-2 py-3 text-[15px] font-semibold text-[#12314e] transition hover:text-[#b45309]">
                      <span className="font-bold text-[#f59e0b]">›</span>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* g) History + Messages */}
      <section className="bg-[#e8eef4]">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <article className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6 sm:p-8`}>
            <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">Our History</p>
            <h2 className="mt-2 text-2xl font-bold text-[#12314e] sm:text-3xl">কলেজের ইতিহাস</h2>
            <p className="mt-4 leading-relaxed text-[#475569]">
              কটিয়াদী উপজেলার বর্তমান পৌরসভা এলাকায় ১৯৬৮ সালে ৭.৭৮ একর জমির ওপর কলেজটি প্রতিষ্ঠা করেন তৎকালীন
              কটিয়াদী উচ্চ বিদ্যালয়ের প্রধান শিক্ষক মোজাফ্‌ফর উদ্দিন আহমদ। পরবর্তীতে সরকারিকরণ ও ডিগ্রি কলেজে
              উন্নীত হয়ে কলেজটি আজ কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ।
            </p>
            <p className="mt-3 leading-relaxed text-[#475569]">
              কলেজটি মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা এবং জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত।
              EIIN {SITE.eiin}, জাতীয় বিশ্ববিদ্যালয় কোড {SITE.nuCode}।
            </p>
            <Link href="/about" className="mt-6 inline-block rounded-lg bg-[#12314e] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#1b3a5c]">
              Read More
            </Link>
          </article>

          <article className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6 sm:p-8`}>
            <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">Messages</p>
            <h2 className="mt-2 text-2xl font-bold text-[#12314e] sm:text-3xl">শুভেচ্ছা বার্তা</h2>

            <div className="mt-5 flex gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#12314e] text-lg font-bold text-[#fbbf24] ring-2 ring-[#f59e0b]">হা</span>
              <div className="min-w-0">
                <h3 className="font-bold text-[#12314e]">অধ্যক্ষের বার্তা</h3>
                <p className="text-[13px] font-semibold text-[#b45309]">মোঃ হারুন আর রশিদ — ভারপ্রাপ্ত অধ্যক্ষ</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  জ্ঞান অর্জনের পাশাপাশি নৈতিকতা ও শৃঙ্খলায় নিজেকে গড়ে তোলাই আমাদের লক্ষ্য।
                </p>
                <Link href="/about/principal" className="mt-1.5 inline-block text-sm font-bold text-[#1b4f9c] hover:underline">পুরো বার্তা পড়ুন ›</Link>
              </div>
            </div>

            <div className="mt-6 flex gap-4 border-t border-[#e2e8f0] pt-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e8eef4] text-lg font-bold text-[#12314e] ring-2 ring-[#cbd5e1]">সভা</span>
              <div className="min-w-0">
                <h3 className="font-bold text-[#12314e]">সভাপতির বার্তা</h3>
                <p className="text-[13px] font-semibold text-[#b45309]">সভাপতি, গভর্নিং বডি <span className="font-medium text-[#94a3b8]">(পরিচয় শীঘ্রই যুক্ত হচ্ছে)</span></p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  গভর্নিং বডির সভাপতির বার্তা ও পরিচয় শীঘ্রই যুক্ত হচ্ছে।
                </p>
                <Link href="/about/governing-body" className="mt-1.5 inline-block text-sm font-bold text-[#1b4f9c] hover:underline">গভর্নিং বডি দেখুন ›</Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* h) Our Teachers — honest cards, no invented names */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHead eyebrow="Our Teachers" title="আমাদের শিক্ষকমণ্ডলী" />
          <Link href="/teachers" className="mb-10 rounded-full bg-[#f59e0b] px-5 py-2 font-display text-[13px] font-bold uppercase tracking-wide text-[#0b2239] transition hover:brightness-105">
            All
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/about/principal" className={`${CARD} group border-t-[3px] border-t-[#f59e0b] px-5 py-7 text-center transition hover:-translate-y-1`}>
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#12314e] text-2xl font-bold text-[#fbbf24] ring-[3px] ring-[#f59e0b]">হা</span>
            <h3 className="mt-4 font-bold text-[#12314e]">মোঃ হারুন আর রশিদ</h3>
            <p className="mt-1 text-sm font-semibold text-[#b45309]">ভারপ্রাপ্ত অধ্যক্ষ</p>
            <p className="mt-0.5 text-[13px] text-[#94a3b8]">সহকারী অধ্যাপক, হিসাববিজ্ঞান বিভাগ</p>
          </Link>
          {DEPARTMENTS.slice(0, 3).map((d) => (
            <Link key={d.slug} href="/teachers" className={`${CARD} group border-t-[3px] border-t-[#f59e0b] px-5 py-7 text-center transition hover:-translate-y-1`}>
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e8eef4] ring-2 ring-[#cbd5e1]">
                <Icon d={I.users} className="h-9 w-9 text-[#94a3b8]" />
              </span>
              <h3 className="mt-4 font-bold text-[#12314e]">{d.name} বিভাগ</h3>
              <p className="mt-1 text-sm font-semibold text-[#b45309]">শিক্ষকমণ্ডলী</p>
              <p className="mt-0.5 text-[13px] text-[#94a3b8]">শিক্ষকদের তালিকা শীঘ্রই যুক্ত হচ্ছে</p>
            </Link>
          ))}
        </div>
      </section>

      {/* i) Upcoming Events + Photo Gallery */}
      <section className="bg-[#e8eef4]">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-[#12314e]">আসন্ন ইভেন্ট</h2>
              <Link href="/events" className="rounded-full bg-[#f59e0b] px-4 py-1.5 text-[13px] font-bold text-[#0b2239] transition hover:brightness-105">সব ইভেন্ট</Link>
            </div>
            <ul className="mt-5 space-y-4">
              {EVENTS.map((e) => (
                <li key={e.slug}>
                  <Link href={`/events/${e.slug}`} className="group flex items-center gap-4 rounded-xl p-2 transition hover:bg-[#f1f5f9]">
                    <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#f59e0b] text-[#0b2239]">
                      <Icon d={I.calendar} className="h-6 w-6" />
                      <span className="mt-0.5 text-[10px] font-bold">শীঘ্রই</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-[#12314e] group-hover:text-[#b45309]">{e.title}</span>
                      <span className="mt-0.5 block text-[13px] text-[#94a3b8]">{e.dateLabel}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-[#12314e]">ছবি গ্যালারি</h2>
              <Link href="/gallery" className="rounded-full bg-[#f59e0b] px-4 py-1.5 text-[13px] font-bold text-[#0b2239] transition hover:brightness-105">সব ছবি</Link>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {GALLERY.slice(0, 6).map((g) => (
                <Link key={g.title} href="/gallery" className="group relative block h-24 overflow-hidden rounded-xl sm:h-28">
                  <Image src={g.image} alt={`${g.title} — ${SITE.name}`} fill sizes="(max-width: 1024px) 33vw, 200px" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2239]/85 to-transparent px-2 pb-1.5 pt-5 text-[11px] font-semibold text-white">
                    {g.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* j) Quick Access / Contact / College Info */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <h2 className="text-xl font-bold text-[#12314e]">কুইক অ্যাক্সেস</h2>
            <ul className="mt-4 space-y-1">
              {QUICK_ACCESS.map((q) => (
                <li key={q.label}>
                  <Link href={q.href} className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-[#f1f5f9]">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${q.chip}`}>
                      <Icon d={q.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-[#12314e] group-hover:text-[#b45309]">{q.label}</span>
                    <span className="ml-auto font-bold text-[#f59e0b]">›</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <h2 className="text-xl font-bold text-[#12314e]">যোগাযোগ</h2>
            <ul className="mt-4 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <Icon d={I.pin} className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Icon d={I.phone} className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
                <a href={`tel:+880${SITE.phone}`} className="font-display tracking-wide transition hover:text-[#b45309]">{SITE.phone}</a>
              </li>
              <li className="flex gap-3">
                <Icon d={I.mail} className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
                <a href={`mailto:${SITE.email}`} className="break-all font-display tracking-wide transition hover:text-[#b45309]">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <Icon d={I.grad} className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
                <span>EIIN: {SITE.eiin}</span>
              </li>
            </ul>
            <Link href="/contact" className="mt-6 inline-block rounded-lg bg-[#12314e] px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-[#1b3a5c]">
              Contact Us ›
            </Link>
          </div>

          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <h2 className="text-xl font-bold text-[#12314e]">কলেজ তথ্য</h2>
            <dl className="mt-4 divide-y divide-[#e2e8f0] text-[15px]">
              {[
                ["EIIN", SITE.eiin],
                ["জাতীয় বিশ্ববিদ্যালয় কোড", SITE.nuCode],
                ["প্রতিষ্ঠা", SITE.founded],
                ["প্রতিষ্ঠাতা", SITE.founder],
                ["ক্যাম্পাস", SITE.campus],
                ["শিক্ষার্থী", SITE.students],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#64748b]">{k}</dt>
                  <dd className="text-right font-bold text-[#12314e]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* k) Achievements / milestones — verified only */}
      <section className="bg-[#e8eef4]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <SectionHead center eyebrow="Achievements" title="অর্জন ও মাইলফলক" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <article key={m.metric} className={`${CARD} border-t-[3px] border-t-[#f59e0b] px-5 py-7 text-center`}>
                <span className="inline-block rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2239]">{m.badge}</span>
                <Icon d={m.icon} className="mx-auto mt-4 h-9 w-9 text-[#12314e]" />
                <h3 className="mt-3 text-xl font-bold text-[#12314e]">{m.metric}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748b]">{m.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* l) Integrity — জাতীয় শুদ্ধাচার কৌশল */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <SectionHead center eyebrow="Integrity" title="জাতীয় শুদ্ধাচার কৌশল" sub="শুদ্ধাচার, দুর্নীতি প্রতিরোধ ও তথ্য অধিকার সংক্রান্ত সরকারি লিংকসমূহ।" />
        <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
          {INTEGRITY_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CARD} group flex items-center gap-3 px-5 py-4 transition hover:border-[#f59e0b]/60`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#12314e] text-[#fbbf24]">
                <Icon d={I.shield} className="h-5 w-5" />
              </span>
              <span className="font-semibold text-[#12314e] group-hover:text-[#b45309]">{l.label}</span>
              <Icon d={I.external} className="ml-auto h-4 w-4 shrink-0 text-[#94a3b8]" />
            </a>
          ))}
        </div>
      </section>

      {/* m) Quick Info & Services */}
      <section className="bg-[#e8eef4]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <SectionHead center eyebrow="Quick Info & Services" title="দ্রুত তথ্য ও সেবা" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
              <h3 className="text-lg font-bold text-[#12314e]">শিক্ষা বোর্ডসমূহ</h3>
              <ol className="mt-4 space-y-1">
                {BOARDS.map((b, i) => (
                  <li key={b.href}>
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#b45309]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12314e] text-[11px] font-bold text-white">{bnNum(i + 1)}</span>
                      {b.label}
                      <Icon d={I.external} className="ml-auto h-3 w-3 text-[#94a3b8]" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
              <h3 className="text-lg font-bold text-[#12314e]">জরুরি হটলাইন</h3>
              <ul className="mt-4 divide-y divide-[#e2e8f0]">
                {HOTLINES.map((h) => (
                  <li key={h.num} className="flex items-center gap-3 py-3">
                    <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-[#dc2626]/10 text-base font-bold text-[#dc2626]">{h.num}</span>
                    <span className="text-sm font-medium text-[#475569]">{h.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] flex flex-col p-6`}>
              <h3 className="text-lg font-bold text-[#12314e]">তথ্য হালনাগাদ</h3>
              <p className="mt-4 flex items-center gap-2.5 text-[15px] text-[#475569]">
                <Icon d={I.calendar} className="h-5 w-5 shrink-0 text-[#b45309]" />
                সর্বশেষ হালনাগাদ: <strong className="text-[#12314e]">২৪ ডিসেম্বর ২০২৬</strong>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
                ওয়েবসাইটের তথ্য নিয়মিত হালনাগাদ করা হয়। কোনো তথ্যে অসঙ্গতি দেখলে কলেজ অফিসে জানানোর অনুরোধ করা হলো।
              </p>
              <Link href="/contact" className="mt-auto inline-block self-start rounded-lg bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b2239] transition hover:brightness-105">
                যোগাযোগ করুন
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* n) Event Calendar */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <SectionHead center eyebrow="Event Calendar" title="ইভেন্ট ক্যালেন্ডার" />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <Suspense fallback={<p className="py-16 text-center text-sm text-[#94a3b8]">ক্যালেন্ডার লোড হচ্ছে…</p>}>
              <MonthCalendar />
            </Suspense>
          </div>
          <div className={`${CARD} border-t-[3px] border-t-[#f59e0b] p-6`}>
            <h3 className="text-lg font-bold text-[#12314e]">এই মাসের ইভেন্ট</h3>
            <ul className="mt-4 divide-y divide-[#e2e8f0]">
              {EVENTS.map((e) => (
                <li key={e.slug} className="py-3.5 first:pt-1">
                  <Link href={`/events/${e.slug}`} className="group flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f59e0b]/15 ring-1 ring-[#f59e0b]/50">
                      <Icon d={I.calendar} className="h-5 w-5 text-[#b45309]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-[#12314e] group-hover:text-[#b45309]">{e.title}</span>
                      <span className="block text-[13px] text-[#94a3b8]">তারিখ শীঘ্রই ঘোষণা করা হবে</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-[#94a3b8]">ইভেন্টের তারিখ নির্ধারিত হলে নোটিশ বোর্ডে জানানো হবে।</p>
          </div>
        </div>
      </section>

      {/* o) Admission CTA */}
      <section className="mx-auto max-w-[1280px] px-4 pb-14 sm:px-6">
        <div className="diagonal-texture flex flex-col items-start gap-6 rounded-2xl border-l-8 border-[#f59e0b] bg-gradient-to-r from-[#0b2239] via-[#12314e] to-[#24466b] px-6 py-10 shadow-[0_16px_40px_rgba(11,34,57,0.35)] sm:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-[#fbbf24]">Admission Open</p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">ভর্তি চলছে — {SITE.name}ে</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-white/80">
              একাদশ শ্রেণি ও ডিগ্রি (পাস) ভর্তির তথ্যের জন্য অনলাইনে আবেদন করুন অথবা কলেজ অফিসে যোগাযোগ করুন।
            </p>
          </div>
          <div className="shrink-0">
            <Link href="/admission/apply" className="inline-block rounded-lg bg-[#f59e0b] px-8 py-3.5 font-display text-base font-bold uppercase tracking-wide text-[#0b2239] shadow-lg transition hover:brightness-105">
              Apply Now
            </Link>
            <a href={`tel:+880${SITE.phone}`} className="mt-3 flex items-center gap-2 font-display text-lg font-bold tracking-wide text-white transition hover:text-[#fbbf24]">
              <Icon d={I.phone} className="h-5 w-5 text-[#f59e0b]" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
