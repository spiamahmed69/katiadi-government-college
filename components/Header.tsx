"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const NAV: NavItem[] = [
  {
    label: "আমাদের সম্পর্কে",
    href: "/about",
    children: [
      { label: "আমাদের গল্প", href: "/about" },
      { label: "অধ্যক্ষের বার্তা", href: "/about/principal" },
      { label: "লক্ষ্য ও উদ্দেশ্য", href: "/about/mission-vision" },
      { label: "গভর্নিং বডি", href: "/about/governing-body" },
    ],
  },
  { label: "নোটিশ", href: "/notices" },
  {
    label: "একাডেমিক তথ্য",
    href: "/academic/programs",
    children: [
      { label: "একাডেমিক প্রোগ্রাম", href: "/academic/programs" },
      { label: "ক্লাস রুটিন", href: "/academic/class-routine" },
      { label: "পরীক্ষার রুটিন", href: "/academic/exam-routine" },
      { label: "সিলেবাস", href: "/academic/syllabus" },
      { label: "ফলাফল", href: "/academic/results" },
      { label: "একাডেমিক ক্যালেন্ডার", href: "/academic/calendar" },
    ],
  },
  { label: "ভর্তি", href: "/admission" },
  { label: "শিক্ষক", href: "/teachers" },
  { label: "বিভাগ", href: "/departments" },
  { label: "গ্যালারি", href: "/gallery" },
  { label: "যোগাযোগ", href: "/contact" },
  {
    label: "লগইন",
    href: "/login",
    children: [
      { label: "লগইন", href: "/login" },
      { label: "স্টাফ পোর্টাল", href: "/staff-portal" },
      { label: "অনলাইনে আবেদন", href: "/admission/apply" },
    ],
  },
];

function isActive(pathname: string, item: NavItem) {
  if (item.children?.some((c) => pathname === c.href)) return true;
  if (item.href === "/about") return pathname.startsWith("/about");
  if (item.href === "/academic/programs") return pathname.startsWith("/academic");
  if (item.href === "/admission") return pathname.startsWith("/admission");
  if (item.href === "/login") return pathname === "/login" || pathname === "/staff-portal";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

const PhoneIcon = (
  <svg className="h-3.5 w-3.5 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
);
const MailIcon = (
  <svg className="h-3.5 w-3.5 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
);
const PinIcon = (
  <svg className="h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
);
const HomeIcon = (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" /></svg>
);
const Chevron = (
  <svg className="h-3.5 w-3.5 shrink-0 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const pathname = usePathname() ?? "/";
  const homeActive = pathname === "/";
  // CSS sticky does not pin inside the flex-column body, so pin with
  // fixed positioning once the nav's sentinel scrolls past the top.
  const [stuck, setStuck] = useState(false);
  const [navH, setNavH] = useState(0);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        if (navRef.current) setNavH(navRef.current.offsetHeight);
      },
      { threshold: 0 }
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  return (
    <>
    <header className="w-full">
      {/* Thin navy top bar */}
      <div className="bg-[#0b2239] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-1.5 text-[13px] sm:px-6">
          <span className="rounded-full bg-[#f59e0b] px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-[#0b2239]">
            EIIN: {SITE.eiin}
          </span>
          <a href={`tel:+880${SITE.phone}`} className="flex items-center gap-1.5 transition hover:text-[#fbbf24]">
            {PhoneIcon}
            <span className="font-display tracking-wide">{SITE.phone}</span>
          </a>
          <a href={`mailto:${SITE.email}`} className="hidden items-center gap-1.5 transition hover:text-[#fbbf24] sm:flex">
            {MailIcon}
            <span className="font-display tracking-wide">{SITE.email}</span>
          </a>
          <Link href="/login" className="ml-auto flex items-center gap-1.5 font-semibold transition hover:text-[#fbbf24]">
            <svg className="h-3.5 w-3.5 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" /></svg>
            লগইন
          </Link>
        </div>
      </div>

      {/* Navy header band */}
      <div className="diagonal-texture border-y border-[#f59e0b]/60 bg-[#12314e]">
        <div className="mx-auto flex max-w-[1280px] items-center gap-4 px-4 py-4 sm:px-6 sm:py-5">
          <Link href="/" className="flex min-w-0 items-center gap-3.5 sm:gap-4" aria-label={`${SITE.name} — হোম`}>
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white ring-[3px] ring-[#f59e0b] sm:h-20 sm:w-20">
              <Image src="/emblem.jpg" alt="কটিয়াদী সরকারি কলেজের প্রতীক" fill sizes="80px" priority className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block text-[26px] font-bold leading-tight text-white sm:text-4xl">
                {SITE.name}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[13px] text-white/75 sm:text-sm">
                {PinIcon}
                {SITE.address}
              </span>
            </span>
          </Link>
          <div className="ml-auto hidden shrink-0 text-right lg:block">
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#fbbf24]">{SITE.nameEn}</p>
            <p className="mt-1 text-sm text-white/75">{SITE.tagline} • প্রতিষ্ঠা: {SITE.founded}</p>
          </div>
        </div>
      </div>

    </header>

      <div ref={sentinelRef} aria-hidden="true" className="h-0 w-full" />
      {stuck && <div aria-hidden="true" style={{ height: navH }} className="w-full" />}
      {/* Sticky nav — fixed once scrolled past (see sentinel above) */}
      <div
        ref={navRef}
        className={`${stuck ? "fixed left-0 right-0 top-0" : "relative"} z-50 w-full border-t-[3px] border-[#f59e0b] bg-[#0b2239] shadow-[0_6px_18px_rgba(11,34,57,0.35)]`}
      >
        {/* Desktop nav */}
        <nav aria-label="প্রধান মেনু" className="mx-auto hidden max-w-[1280px] items-stretch px-4 sm:px-6 lg:flex">
          <Link
            href="/"
            aria-current={homeActive ? "page" : undefined}
            className={`flex items-center gap-1.5 px-4 py-3 text-[15px] font-bold transition ${
              homeActive ? "bg-[#f59e0b] text-[#0b2239]" : "text-white hover:bg-white/10 hover:text-[#fbbf24]"
            }`}
          >
            {HomeIcon}
            হোম
          </Link>
          <ul className="flex flex-wrap items-stretch">
            {NAV.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.label} className="group relative flex">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-1 whitespace-nowrap px-3.5 py-3 text-[15px] font-semibold transition xl:px-4 ${
                      active ? "bg-[#f59e0b] text-[#0b2239]" : "text-white hover:bg-white/10 hover:text-[#fbbf24]"
                    }`}
                  >
                    {item.label}
                    {item.children && Chevron}
                  </Link>
                  {item.children && (
                    <ul className="invisible absolute left-0 top-full z-50 min-w-[230px] border-t-[3px] border-[#f59e0b] bg-[#12314e] py-1.5 opacity-0 shadow-2xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      {item.children.map((c) => (
                        <li key={c.href + c.label}>
                          <Link
                            href={c.href}
                            className={`block px-4 py-2.5 text-sm font-medium transition hover:bg-[#f59e0b] hover:text-[#0b2239] ${
                              pathname === c.href ? "bg-white/10 text-[#fbbf24]" : "text-white"
                            }`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile nav strip: amber Home block + hamburger */}
        <div className="flex items-stretch justify-between lg:hidden">
          <Link
            href="/"
            aria-current={homeActive ? "page" : undefined}
            className={`flex items-center gap-1.5 px-4 py-3 text-[15px] font-bold ${
              homeActive ? "bg-[#f59e0b] text-[#0b2239]" : "text-white"
            }`}
          >
            {HomeIcon}
            হোম
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-white"
          >
            মেনু
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile panel */}
        {open && (
          <nav aria-label="মোবাইল মেনু" className="max-h-[72vh] overflow-y-auto border-t border-white/10 bg-[#0b2239] lg:hidden">
            <ul className="py-1">
              {NAV.map((item) => {
                const active = isActive(pathname, item);
                const expanded = openSub === item.label;
                return (
                  <li key={item.label} className="border-b border-white/5 last:border-0">
                    <div className="flex items-stretch">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex-1 px-5 py-3 text-[15px] font-semibold ${
                          active ? "bg-[#f59e0b] text-[#0b2239]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() => setOpenSub(expanded ? null : item.label)}
                          aria-expanded={expanded}
                          aria-label={`${item.label} সাবমেনু`}
                          className="px-4 text-white"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                        </button>
                      )}
                    </div>
                    {item.children && expanded && (
                      <ul className="bg-[#12314e] py-1">
                        {item.children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link
                              href={c.href}
                              onClick={() => setOpen(false)}
                              className={`block px-8 py-2.5 text-sm ${
                                pathname === c.href ? "font-bold text-[#fbbf24]" : "text-white/90"
                              }`}
                            >
                              <span className="mr-2 text-[#f59e0b]">›</span>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}
