"use client";

import { useState } from "react";

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  return sent ? (
    <div className="rounded-2xl bg-[#f0fdf4] px-6 py-8 text-center ring-1 ring-[#bbf7d0]">
      <p className="text-lg font-bold text-[#15803d]">ধন্যবাদ! আপনার বার্তা নেওয়া হয়েছে।</p>
      <p className="mt-2 text-sm text-[#475569]">
        অনলাইন বার্তা ব্যবস্থা শীঘ্রই চালু হচ্ছে — জরুরি প্রয়োজনে কলেজ অফিসে সরাসরি যোগাযোগ করুন।
      </p>
    </div>
  ) : (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-[#e2e8f0]"
    >
      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : ""}`}>
        <input required placeholder="আপনার নাম" className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required type="email" placeholder="ইমেইল ঠিকানা" className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input placeholder="ফোন নম্বর" className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input placeholder="বিষয়" className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <textarea required rows={4} placeholder="আপনার বার্তা লিখুন..." className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8] sm:col-span-2" />
      </div>
      <button type="submit" className="mt-5 w-full rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#0b2447] transition hover:brightness-105">
        বার্তা পাঠান
      </button>
    </form>
  );
}
