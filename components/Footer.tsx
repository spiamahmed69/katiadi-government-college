"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

const QUICK_LINKS = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "নোটিশ বোর্ড", href: "/notices" },
  { label: "ভর্তি", href: "/admission" },
  { label: "বিভাগসমূহ", href: "/departments" },
  { label: "শিক্ষক", href: "/teachers" },
  { label: "গ্যালারি", href: "/gallery" },
];

const IMPORTANT_PAGES = [
  { label: "অনলাইনে আবেদন", href: "/admission/apply" },
  { label: "ফলাফল", href: "/academic/results" },
  { label: "ক্লাস রুটিন", href: "/academic/class-routine" },
  { label: "সিলেবাস", href: "/academic/syllabus" },
  { label: "ডাউনলোড", href: "/downloads" },
  { label: "লাইব্রেরি", href: "/library" },
  { label: "প্রাক্তন শিক্ষার্থী", href: "/alumni" },
  { label: "ডেভেলপার", href: "/developer" },
];

function FooterHead({ children }: { children: string }) {
  return (
    <h3 className="mb-4 border-b-2 border-[#f59e0b] pb-2 text-base font-bold text-white">
      {children}
    </h3>
  );
}

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="diagonal-texture border-t-[3px] border-[#f59e0b] bg-[#0b2239] text-slate-300">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#f59e0b]">
                <Image src="/emblem.jpg" alt="কটিয়াদী সরকারি কলেজের প্রতীক" fill sizes="56px" className="object-cover" />
              </span>
              <div>
                <p className="text-lg font-bold leading-tight text-white">{SITE.name}</p>
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fbbf24]">
                  {SITE.nameEn}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              {SITE.founded} প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) পর্যায়ে শিক্ষা দান করে আসছে।
            </p>
            <p className="mt-3 text-sm text-slate-400">
              EIIN: <span className="font-display font-semibold text-[#fbbf24]">{SITE.eiinEn}</span>
              {" • "}জাতীয় বিশ্ববিদ্যালয় কোড: <span className="font-semibold text-[#fbbf24]">{SITE.nuCode}</span>
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="দ্রুত লিংক">
            <FooterHead>দ্রুত লিংক</FooterHead>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-[#fbbf24]">
                    <span className="mr-2 font-bold text-[#f59e0b]">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Important pages */}
          <nav aria-label="গুরুত্বপূর্ণ পেজ">
            <FooterHead>গুরুত্বপূর্ণ পেজ</FooterHead>
            <ul className="space-y-2.5 text-sm">
              {IMPORTANT_PAGES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-[#fbbf24]">
                    <span className="mr-2 font-bold text-[#f59e0b]">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <FooterHead>যোগাযোগ</FooterHead>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
                <a href={`tel:+880${SITE.phone}`} className="font-display tracking-wide transition hover:text-[#fbbf24]">{SITE.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                <a href={`mailto:${SITE.email}`} className="break-all font-display tracking-wide transition hover:text-[#fbbf24]">{SITE.email}</a>
              </li>
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2V18c0 1.7 3.1 3 7 3s7-1.3 7-3v-4.8l-7 3.8-7-3.8z" /></svg>
                <span>EIIN: {SITE.eiin} • NU কোড: {SITE.nuCode}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 bg-black/20">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-4 text-center text-[13px] text-slate-400 sm:px-6 md:flex-row md:text-left">
            <p>© ২০২৬ {SITE.name}। সর্বস্বত্ব সংরক্ষিত।</p>
            <p>
              EIIN: <span className="font-display">{SITE.eiinEn}</span> • NU Code: {SITE.nuCode} • সর্বশেষ হালনাগাদ: ২৪ ডিসেম্বর ২০২৬
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="উপরে যান"
          className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#12314e] text-white shadow-xl ring-2 ring-[#f59e0b] transition hover:bg-[#1b3a5c]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      )}
    </>
  );
}
