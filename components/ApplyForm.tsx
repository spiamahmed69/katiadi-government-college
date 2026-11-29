"use client";

import { useState } from "react";

export default function ApplyForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl bg-[#f0fdf4] px-6 py-10 text-center ring-1 ring-[#bbf7d0]">
        <p className="text-xl font-extrabold text-[#15803d]">আপনার তথ্য নেওয়া হয়েছে</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#475569]">
          অনলাইন আবেদন ব্যবস্থা চালু হলে আপনার আবেদন প্রক্রিয়াকরণ করা হবে। ভর্তি সংক্রান্ত জরুরি তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন — ফোন: ০১৭১৪৬৩৭৪২৩।
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] sm:p-8"
    >
      <h2 className="text-lg font-extrabold text-[#0f2a5a]">আবেদনকারীর তথ্য</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <input required placeholder="পূর্ণ নাম (বাংলায়)" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required placeholder="পূর্ণ নাম (ইংরেজিতে)" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required placeholder="জন্ম তারিখ (দিন/মাস/বছর)" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required type="tel" placeholder="মোবাইল নম্বর" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required type="email" placeholder="ইমেইল ঠিকানা" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <select required defaultValue="" className="rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]">
          <option value="" disabled>প্রোগ্রাম নির্বাচন করুন</option>
          <option>উচ্চ মাধ্যমিক (একাদশ শ্রেণি)</option>
          <option>ডিগ্রি (পাস) — বি.এ.</option>
          <option>ডিগ্রি (পাস) — বি.এস.এস.</option>
          <option>ডিগ্রি (পাস) — বি.বি.এস.</option>
          <option>ডিগ্রি (পাস) — বি.এসসি.</option>
        </select>
        <input required placeholder="এসএসসি/এইচএসসি রোল নম্বর" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input required placeholder="পাসের বছর" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input placeholder="পিতার নাম" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <input placeholder="মাতার নাম" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <textarea rows={3} placeholder="ঠিকানা" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8] sm:col-span-2" />
      </div>
      <button type="submit" className="mt-6 w-full rounded-full bg-[#f59e0b] px-6 py-3.5 text-sm font-bold text-[#0b2447] transition hover:brightness-105">
        আবেদন জমা দিন
      </button>
    </form>
  );
}
