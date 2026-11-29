"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NOTICES } from "@/lib/site";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const NAV: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Principal's Message", href: "/about/principal" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Governing Body", href: "/about/governing-body" },
    ],
  },
  {
    label: "Academic",
    href: "/academic/programs",
    children: [
      { label: "Academic Programs", href: "/academic/programs" },
      { label: "Class Routine", href: "/academic/class-routine" },
      { label: "Exam Routine", href: "/academic/exam-routine" },
      { label: "Syllabus", href: "/academic/syllabus" },
      { label: "Results", href: "/academic/results" },
      { label: "Academic Calendar", href: "/academic/calendar" },
    ],
  },
  {
    label: "Admission",
    href: "/admission",
    children: [
      { label: "Admission Process", href: "/admission" },
      { label: "Apply Online", href: "/admission/apply" },
      { label: "Requirements", href: "/admission" },
      { label: "Fee Structure", href: "/admission" },
    ],
  },
  { label: "All Clubs", href: "/clubs" },
  {
    label: "Teachers & Staffs",
    href: "/teachers",
    children: [
      { label: "Teachers", href: "/teachers" },
      { label: "Staff Portal", href: "/staff-portal" },
    ],
  },
  { label: "Library", href: "/library" },
  { label: "Departments", href: "/departments" },
  { label: "Gallery", href: "/gallery" },
  { label: "Notice Board", href: "/notices" },
  { label: "Downloads", href: "/downloads" },
  { label: "Alumni", href: "/alumni" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <header className="w-full">
      {/* White top bar — scrolls away */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#1d4ed8] bg-white sm:h-14 sm:w-14">
              <Image src="/emblem.jpg" alt="কটিয়াদী সরকারি কলেজের প্রতীক" fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-extrabold leading-tight text-[#1d4ed8] sm:text-2xl">
                কটিয়াদী সরকারি কলেজ
              </span>
              <span className="block text-xs font-semibold text-[#15803d] sm:text-sm">
                জ্ঞান, শৃঙ্খলা ও নৈতিকতা
              </span>
            </span>
          </Link>
          <div className="hidden items-center gap-2 md:flex">
            <Link href="/admission" className="rounded-full bg-[#0284c7] px-4 py-2 text-sm font-bold text-white transition hover:brightness-110">
              ভর্তি
            </Link>
            <Link href="/events" className="rounded-full bg-[#dc2626] px-4 py-2 text-sm font-bold text-white transition hover:brightness-110">
              Career Corner
            </Link>
            <Link href="/login" className="rounded-full bg-[#047857] px-4 py-2 text-sm font-bold text-white transition hover:brightness-110">
              লগইন
            </Link>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5b0a8f] text-white md:hidden"
            aria-label="মেনু খুলুন"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Purple nav bar + ticker — sticky */}
      <div className="sticky top-0 z-50">
        <nav className="hidden bg-[#5b0a8f] shadow-md md:block">
          <div className="mx-auto flex max-w-[1280px] items-center px-4 sm:px-6">
            <Link href="/" className="mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-white transition hover:bg-white/10" aria-label="হোম">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" /></svg>
            </Link>
            <ul className="flex flex-wrap items-center">
              {NAV.map((item) => (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="block whitespace-nowrap px-3 py-3 text-[14px] font-semibold text-white transition hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="invisible absolute left-0 top-full z-50 min-w-[220px] rounded-xl bg-white py-2 opacity-0 shadow-xl ring-1 ring-black/5 transition-all group-hover:visible group-hover:opacity-100">
                      {item.children.map((c) => (
                        <li key={c.href + c.label}>
                          <Link href={c.href} className="block px-4 py-2 text-sm font-medium text-[#0b2447] transition hover:bg-[#f1f5f9] hover:text-[#5b0a8f]">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[70vh] overflow-y-auto bg-[#5b0a8f] px-4 py-3 md:hidden">
            <Link href="/" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-bold text-white hover:bg-white/10">হোম</Link>
            {NAV.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={() => setOpen(false)} className="flex-1 rounded-lg px-3 py-2.5 font-semibold text-white hover:bg-white/10">
                    {item.label}
                  </Link>
                  {item.children && (
                    <button onClick={() => setOpenSub(openSub === item.label ? null : item.label)} className="px-3 py-2 text-white" aria-label="সাবমেনু">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                  )}
                </div>
                {item.children && openSub === item.label && (
                  <div className="mb-1 ml-4 border-l-2 border-white/30 pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href + c.label} href={c.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/10">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-3 flex gap-2 border-t border-white/20 pt-3">
              <Link href="/admission" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-[#0284c7] px-3 py-2 text-center text-sm font-bold text-white">ভর্তি</Link>
              <Link href="/events" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-[#dc2626] px-3 py-2 text-center text-sm font-bold text-white">Career Corner</Link>
              <Link href="/login" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-[#047857] px-3 py-2 text-center text-sm font-bold text-white">লগইন</Link>
            </div>
          </div>
        )}

        {/* Notice ticker */}
        <div className="border-b border-[#e2e8f0] bg-white">
          <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-2 sm:px-6">
            <span className="shrink-0 rounded-full bg-[#047857] px-3 py-1 text-[11px] font-extrabold tracking-wide text-white">
              LATEST NOTICE
            </span>
            <div className="relative min-w-0 flex-1 overflow-hidden">
              <div className="ticker-track flex w-max whitespace-nowrap">
                {[0, 1].map((n) => (
                  <span key={n} className="flex items-center">
                    {NOTICES.map((nt) => (
                      <Link key={n + nt.slug} href={`/notices/${nt.slug}`} className="mx-6 inline-block py-1.5 text-sm font-medium text-[#0b2447] hover:text-[#1d4ed8]">
                        {nt.title}
                      </Link>
                    ))}
                  </span>
                ))}
              </div>
            </div>
            <Link href="/notices" className="hidden shrink-0 rounded-full bg-[#f59e0b] px-4 py-2.5 text-xs font-bold text-[#0b2447] transition hover:brightness-105 sm:block">
              View All Notices
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
