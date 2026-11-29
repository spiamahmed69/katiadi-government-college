"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="bg-[#081a33] text-slate-300">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white/40 bg-white">
                <Image src="/emblem.jpg" alt="কটিয়াদী সরকারি কলেজের প্রতীক" fill className="object-cover" />
              </span>
              <div>
                <p className="text-base font-extrabold leading-tight text-white">কটিয়াদী সরকারি কলেজ</p>
                <p className="text-xs font-semibold text-[#10b981]">জ্ঞান, শৃঙ্খলা ও নৈতিকতা</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              ১৯৬৮ সালে প্রতিষ্ঠিত কটিয়াদী উপজেলার সর্বোচ্চ বিদ্যাপীঠ। উচ্চ মাধ্যমিক ও ডিগ্রি (পাস) পর্যায়ে শিক্ষা দান করে আসছে।
            </p>
            <p className="mt-3 text-xs text-slate-400">EIIN: {SITE.eiinEn} • NU Code: {SITE.nuCode}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Academic Programs", href: "/academic/programs" },
                { label: "Notice Board", href: "/notices" },
                { label: "Gallery", href: "/gallery" },
                { label: "Library", href: "/library" },
                { label: "Alumni", href: "/alumni" },
                { label: "Developer", href: "/developer" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-[#f59e0b]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Admissions</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Admission Process", href: "/admission" },
                { label: "Apply Online", href: "/admission/apply" },
                { label: "Requirements", href: "/admission" },
                { label: "Fee Structure", href: "/admission" },
                { label: "Results", href: "/academic/results" },
                { label: "Downloads", href: "/downloads" },
              ].map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="transition hover:text-[#f59e0b]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
                <a href={`tel:+880${SITE.phone}`} className="transition hover:text-[#f59e0b]">{SITE.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                <a href={`mailto:${SITE.email}`} className="break-all transition hover:text-[#f59e0b]">{SITE.email}</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Newsletter</h3>
            <p className="text-sm leading-relaxed">কলেজের নোটিশ ও খবর ইমেইলে পেতে সাবস্ক্রাইব করুন।</p>
            {subscribed ? (
              <p className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-[#10b981]">
                ধন্যবাদ! সাবস্ক্রিপশন নেওয়া হয়েছে।
              </p>
            ) : (
              <form
                className="mt-4 flex overflow-hidden rounded-full bg-white"
                onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
              >
                <input type="email" required placeholder="আপনার ইমেইল" className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-[#0b2447] outline-none" />
                <button type="submit" className="shrink-0 bg-[#f59e0b] px-4 py-2.5 text-sm font-bold text-[#0b2447] transition hover:brightness-105">
                  Subscribe
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-slate-400">নিউজলেটার সাবস্ক্রিপশন শীঘ্রই চালু হচ্ছে।</p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
            <p>© ২০২৬ কটিয়াদী সরকারি কলেজ। সর্বস্বত্ব সংরক্ষিত।</p>
            <p>
              Project by{" "}
              <a href="https://nlith-agency.netlify.app/" target="_blank" rel="noopener noreferrer" className="font-bold text-white transition hover:text-[#f59e0b]">
                Nlith Agency
              </a>
            </p>
            <div className="flex gap-5">
              <Link href="/about" className="transition hover:text-white">Privacy Policy</Link>
              <Link href="/about" className="transition hover:text-white">Terms of Service</Link>
              <Link href="/admission" className="transition hover:text-white">Refund Policy</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp float */}
      <a
        href="https://wa.me/8801714637423"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp-এ যোগাযোগ করুন"
        className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25d366] p-3 text-white shadow-xl transition hover:scale-105"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" /></svg>
      </a>

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="উপরে যান"
          className="fixed bottom-5 right-20 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#f59e0b] text-[#0b2447] shadow-xl transition hover:brightness-105"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      )}
    </>
  );
}
