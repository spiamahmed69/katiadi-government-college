import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";
import ContactForm from "@/components/ContactForm";
import { SectionHead, JsonLd, collegeJsonLd } from "@/components/ui";
import { NOTICES, EVENTS, POSTS, GALLERY, IMG, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
  description:
    "কটিয়াদী সরকারি কলেজ — ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা, EIIN ১১০৪৩৪, কটিয়াদী, কিশোরগঞ্জ।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/" },
  openGraph: {
    title: "কটিয়াদী সরকারি কলেজ | Katiadi Government College",
    description: "১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) শিক্ষা।",
    url: "https://katiadi-government-college.vercel.app/",
    images: [{ url: "/emblem.jpg", width: 500, height: 563, alt: "কটিয়াদী সরকারি কলেজের প্রতীক" }],
  },
};

const QUICK_LINKS = [
  { label: "ভর্তি তথ্য", href: "/admission", grad: "from-[#1d4ed8] to-[#0ea5e9]" },
  { label: "নোটিশ বোর্ড", href: "/notices", grad: "from-[#059669] to-[#10b981]" },
  { label: "ফলাফল", href: "/academic/results", grad: "from-[#5b0a8f] to-[#9333ea]" },
  { label: "রুটিন", href: "/academic/class-routine", grad: "from-[#b45309] to-[#f59e0b]" },
  { label: "লাইব্রেরি", href: "/library", grad: "from-[#0f766e] to-[#14b8a6]" },
  { label: "গ্যালারি", href: "/gallery", grad: "from-[#be185d] to-[#f472b6]" },
];

const STATS = [
  { value: "১৯৬৮", label: "প্রতিষ্ঠাকাল" },
  { value: "১১০৪৩৪", label: "EIIN নম্বর" },
  { value: "প্রায় ৩,০০০", label: "শিক্ষার্থী" },
  { value: "৭.৭৮ একর", label: "ক্যাম্পাস" },
  { value: "৪টি", label: "ডিগ্রি (পাস) কোর্স" },
  { value: "৩৮০", label: "ডিগ্রি আসন" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={collegeJsonLd()} />
      <HeroCarousel />

      {/* Quick-link tiles overlapping hero */}
      <div className="relative z-10 mx-auto -mt-10 max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK_LINKS.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className={`rounded-2xl bg-gradient-to-br ${q.grad} px-4 py-5 text-center text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl`}
            >
              {q.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Stats band — verified numbers only */}
      <section className="mt-14 bg-[#0b2447]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:grid-cols-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-sm font-medium text-[#fbbf24]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <SectionHead center eyebrow="Leadership Messages" title="নেতৃত্বের বার্তা" />
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] sm:flex-row">
            <div className="relative min-h-[220px] w-full bg-[#0f2a5c] sm:w-[40%]">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f59e0b] text-2xl font-extrabold text-[#0b2447]">হা</span>
                <p className="mt-3 font-bold text-white">মোঃ হারুন আর রশিদ</p>
                <p className="text-xs text-white/70">ভারপ্রাপ্ত অধ্যক্ষ</p>
              </div>
            </div>
            <div className="flex-1 p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#15803d]">অধ্যক্ষের বার্তা</p>
              <h3 className="mt-2 text-xl font-extrabold text-[#0f2a5a]">শিক্ষাই আলো, শৃঙ্খলাই শক্তি</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                প্রিয় শিক্ষার্থীবৃন্দ, কটিয়াদী সরকারি কলেজ ১৯৬৮ সাল থেকে এ অঞ্চলের শিক্ষার্থীদের উচ্চশিক্ষার দ্বার উন্মোচন করে আসছে। জ্ঞান অর্জনের পাশাপাশি নৈতিকতা ও শৃঙ্খলায় নিজেকে গড়ে তোলাই আমাদের লক্ষ্য।
              </p>
              <p className="mt-4 border-l-4 border-[#f59e0b] pl-3 text-sm font-bold text-[#0f2a5a]">
                মোঃ হারুন আর রশিদ
                <span className="block text-xs font-semibold text-[#15803d]">ভারপ্রাপ্ত অধ্যক্ষ, সহকারী অধ্যাপক (হিসাববিজ্ঞান)</span>
              </p>
              <Link href="/about/principal" className="mt-4 inline-block text-sm font-bold text-[#1d4ed8] hover:underline">পুরো বার্তা পড়ুন →</Link>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] sm:flex-row">
            <div className="relative min-h-[220px] w-full bg-[#5b0a8f] sm:w-[40%]">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-2xl font-extrabold text-white">সভা</span>
                <p className="mt-3 font-bold text-white">সভাপতি</p>
                <p className="text-xs text-white/70">গভর্নিং বডি</p>
              </div>
            </div>
            <div className="flex-1 p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#15803d]">সভাপতির বার্তা</p>
              <h3 className="mt-2 text-xl font-extrabold text-[#0f2a5a]">গভর্নিং বডির শুভেচ্ছা</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                গভর্নিং বডির সভাপতির বার্তা ও পরিচয় শীঘ্রই যুক্ত হচ্ছে। কলেজের উন্নয়নে গভর্নিং বডি শিক্ষক, শিক্ষার্থী ও অভিভাবকদের সঙ্গে একযোগে কাজ করে যাচ্ছে।
              </p>
              <p className="mt-4 border-l-4 border-[#f59e0b] pl-3 text-sm font-bold text-[#0f2a5a]">
                সভাপতি
                <span className="block text-xs font-semibold text-[#15803d]">গভর্নিং বডি, কটিয়াদী সরকারি কলেজ</span>
              </p>
              <Link href="/about/governing-body" className="mt-4 inline-block text-sm font-bold text-[#1d4ed8] hover:underline">গভর্নিং বডি দেখুন →</Link>
            </div>
          </article>
        </div>
      </section>

      {/* Campus Desk */}
      <section className="bg-[#f1f5f9]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
          <SectionHead center eyebrow="Campus Desk" title="ক্যাম্পাস ডেস্ক" sub="নোটিশ, আসন্ন ইভেন্ট ও দরকারি লিংক — এক জায়গায়।" />
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Latest Notices */}
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">Latest Notices</h3>
              <div className="mt-4 space-y-3">
                {NOTICES.map((n) => (
                  <Link key={n.slug} href={`/notices/${n.slug}`} className="flex gap-3 rounded-xl p-2 transition hover:bg-[#f8fafc]">
                    <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0f2a5c] text-white">
                      <span className="text-lg font-extrabold leading-none">{n.date.split(" ")[0]}</span>
                      <span className="mt-0.5 text-[10px]">{n.date.split(" ").slice(1).join(" ")}</span>
                    </span>
                    <span>
                      <span className="text-sm font-bold leading-snug text-[#0f2a5a]">{n.title}</span>
                      {n.isNew && <span className="ml-2 rounded-full bg-[#047857] px-2 py-0.5 text-[10px] font-bold text-white">New</span>}
                      <span className="mt-1 block text-xs text-[#64748b]">{n.no} • {n.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/notices" className="mt-4 inline-block rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b2447]">সব নোটিশ দেখুন</Link>
            </div>

            {/* Upcoming Events */}
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h3 className="text-lg font-extrabold text-[#0f2a5a]">Upcoming Events</h3>
              <div className="mt-4 space-y-3">
                {EVENTS.map((e) => (
                  <Link key={e.slug} href={`/events/${e.slug}`} className="flex gap-3 rounded-xl p-2 transition hover:bg-[#f8fafc]">
                    <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#047857] text-white">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5z" /></svg>
                    </span>
                    <span>
                      <span className="text-sm font-bold leading-snug text-[#0f2a5a]">{e.title}</span>
                      <span className="ml-2 rounded-full bg-[#047857] px-2 py-0.5 text-[10px] font-bold text-white">Upcoming</span>
                      <span className="mt-1 block text-xs text-[#64748b]">{e.dateLabel}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/events" className="mt-4 inline-block rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#0b2447]">সব ইভেন্ট দেখুন</Link>
            </div>

            {/* Quick Links */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0b1f4b] to-[#1d4ed8] p-6 text-white shadow-md">
              <h3 className="text-lg font-extrabold">Quick Links</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: "ভর্তির আবেদন", href: "/admission/apply" },
                  { label: "ফলাফল", href: "/academic/results" },
                  { label: "রুটিন", href: "/academic/class-routine" },
                  { label: "সিলেবাস", href: "/academic/syllabus" },
                  { label: "ডাউনলোড", href: "/downloads" },
                  { label: "যোগাযোগ", href: "/contact" },
                ].map((l) => (
                  <Link key={l.label} href={l.href} className="rounded-xl bg-white/10 px-4 py-3 text-center text-sm font-bold transition hover:bg-white/20">
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-white/10 p-4 text-sm leading-relaxed">
                <p className="font-bold text-[#fbbf24]">কলেজ অফিস</p>
                <p className="mt-1">{SITE.address}</p>
                <p className="mt-1">ফোন: {SITE.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <SectionHead center eyebrow="Academic Programs" title="একাডেমিক প্রোগ্রাম" sub="উচ্চ মাধ্যমিক ও জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত ডিগ্রি (পাস) কোর্স।" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { img: IMG.classroomEmpty, badge: "উচ্চ মাধ্যমিক", title: "উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ)", text: "ঢাকা শিক্ষা বোর্ড অধিভুক্ত একাদশ ও দ্বাদশ শ্রেণির প্রোগ্রাম।", href: "/academic/programs" },
            { img: IMG.library3, badge: "ডিগ্রি (পাস)", title: "ডিগ্রি (পাস) — ৪টি কোর্স", text: "BA, BSS, BBS ও BSc (পাস) — মোট ৩৮০ আসন, জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত।", href: "/departments" },
            { img: IMG.library, badge: "লাইব্রেরি", title: "লাইব্রেরি ও পাঠাগার", text: "পড়াশোনা ও গবেষণার জন্য কলেজ লাইব্রেরি — বই, জার্নাল ও শান্ত পরিবেশ।", href: "/library" },
          ].map((c) => (
            <Link key={c.title} href={c.href} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-52 overflow-hidden">
                <Image src={c.img} alt={c.title} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{c.badge}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-[#0f2a5a]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{c.text}</p>
                <span className="mt-4 inline-block text-sm font-bold text-[#1d4ed8]">বিস্তারিত দেখুন →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Gallery mosaic */}
      <section className="bg-[#f8fafc]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
          <SectionHead center eyebrow="Gallery" title="ক্যাম্পাস গ্যালারি" />
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/gallery" className="group relative block overflow-hidden rounded-2xl md:row-span-2">
              <Image src={GALLERY[0].image} alt={GALLERY[0].title} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4"><span className="text-xs font-bold text-[#fbbf24]">{GALLERY[0].cat}</span><span className="block font-extrabold text-white">{GALLERY[0].title}</span></span>
            </Link>
            {GALLERY.slice(1, 5).map((g) => (
              <Link key={g.title} href="/gallery" className="group relative block h-44 overflow-hidden rounded-2xl md:h-56">
                <Image src={g.image} alt={g.title} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4"><span className="text-xs font-bold text-[#fbbf24]">{g.cat}</span><span className="block font-extrabold text-white">{g.title}</span></span>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/gallery" className="inline-block rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#0b2447]">সব ছবি দেখুন</Link>
          </div>
        </div>
      </section>

      {/* Alumni spotlight (no fake testimonials) */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <SectionHead center eyebrow="Alumni Spotlight" title="গর্বিত প্রাক্তন শিক্ষার্থী" sub="কটিয়াদী সরকারি কলেজের প্রাক্তন শিক্ষার্থীরা দেশের বিভিন্ন ক্ষেত্রে সাফল্যের সঙ্গে কাজ করছেন।" />
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-[#e2e8f0]">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0f2a5c] text-2xl font-extrabold text-white">নূ</span>
            <div className="mt-4 flex justify-center gap-1 text-[#f59e0b]">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" /></svg>
              ))}
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">নূর মোহাম্মদ</h3>
            <p className="mt-1 text-sm font-semibold text-[#15803d]">সাবেক আইজিপি ও সাংসদ</p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">বাংলাদেশ পুলিশের সাবেক মহাপরিদর্শক (আইজিপি) এবং কিশোরগঞ্জ-২ আসনের সাবেক সংসদ সদস্য।</p>
            <Link href="/blog/nur-mohammad-alumnus" className="mt-4 inline-block text-sm font-bold text-[#1d4ed8] hover:underline">বিস্তারিত পড়ুন →</Link>
          </article>
          {[1, 2].map((n) => (
            <article key={n} className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] p-6 text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e2e8f0] text-2xl font-extrabold text-[#64748b]">?</span>
              <h3 className="mt-3 text-lg font-extrabold text-[#0f2a5a]">প্রাক্তন শিক্ষার্থী</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748b]">আরও প্রাক্তন শিক্ষার্থীর তথ্য সংগ্রহের কাজ চলছে; শীঘ্রই যুক্ত করা হবে।</p>
            </article>
          ))}
        </div>
      </section>

      {/* Admission Open banner */}
      <section className="bg-gradient-to-r from-[#0b1f4b] via-[#0f2a5c] to-[#09367f]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#fbbf24]">Admission Open 2026</p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">ভর্তি চলছে — কটিয়াদী সরকারি কলেজে</h2>
            <p className="mt-2 text-white/80">ভর্তি সংক্রান্ত তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন অথবা নোটিশ বোর্ড দেখুন।</p>
          </div>
          <div className="shrink-0 text-center">
            <a href={`tel:+880${SITE.phone}`} className="block text-2xl font-extrabold text-[#fbbf24] sm:text-3xl">{SITE.phone}</a>
            <Link href="/admission/apply" className="mt-4 inline-block rounded-full bg-[#f59e0b] px-7 py-3 text-sm font-bold text-[#0b2447]">এখনই আবেদন করুন</Link>
          </div>
        </div>
      </section>

      {/* Latest blog */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <SectionHead center eyebrow="News & Articles" title="সর্বশেষ খবর ও লেখা" />
        <div className="grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#0b2447]">{p.category}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold leading-snug text-[#0f2a5a]">{p.title}</h3>
                <p className="mt-2 text-xs font-semibold text-[#64748b]">{p.date} • {p.author}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/blog" className="inline-block rounded-full bg-[#0f2a5c] px-6 py-3 text-sm font-bold text-white">সব লেখা দেখুন</Link>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-[#f1f5f9]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
          <SectionHead center eyebrow="Contact" title="যোগাযোগ করুন" />
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { label: "ঠিকানা", value: SITE.address },
                  { label: "ফোন", value: SITE.phone },
                  { label: "ইমেইল", value: SITE.email },
                  { label: "EIIN / NU Code", value: `${SITE.eiinEn} / ${SITE.nuCode}` },
                ].map((c) => (
                  <div key={c.label} className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-[#e2e8f0]">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">{c.label}</p>
                    <p className="mt-1.5 text-sm font-bold leading-relaxed text-[#0f2a5a]">{c.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl shadow-md ring-1 ring-[#e2e8f0]">
                <iframe
                  title="কটিয়াদী সরকারি কলেজের মানচিত্র"
                  src={`https://www.google.com/maps?q=${SITE.lat},${SITE.lng}&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
