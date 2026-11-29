"use client";

import { useState } from "react";

export default function ResultsSearch() {
  const [searched, setSearched] = useState(false);
  return (
    <div className="mx-auto max-w-[900px] rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
      <h2 className="text-lg font-extrabold text-[#0f2a5a]">ফলাফল অনুসন্ধান</h2>
      <form
        className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        onSubmit={(e) => { e.preventDefault(); setSearched(true); }}
      >
        <input required placeholder="Student ID" className="rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        <select required defaultValue="" className="rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]">
          <option value="" disabled>শ্রেণি নির্বাচন করুন</option>
          <option>একাদশ শ্রেণি</option>
          <option>দ্বাদশ শ্রেণি</option>
          <option>ডিগ্রি (পাস) ১ম বর্ষ</option>
          <option>ডিগ্রি (পাস) ২য় বর্ষ</option>
          <option>ডিগ্রি (পাস) ৩য় বর্ষ</option>
        </select>
        <select required defaultValue="" className="rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]">
          <option value="" disabled>পরীক্ষা নির্বাচন করুন</option>
          <option>১ম সাময়িক</option>
          <option>২য় সাময়িক</option>
          <option>বার্ষিক</option>
          <option>বোর্ড / জাতীয় বিশ্ববিদ্যালয়</option>
        </select>
        <select required defaultValue="" className="rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]">
          <option value="" disabled>বছর</option>
          <option>২০২৬</option>
          <option>২০২৫</option>
          <option>২০২৪</option>
        </select>
        <button type="submit" className="rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#0b2447] transition hover:brightness-105 sm:col-span-2 lg:col-span-4">
          ফলাফল খুঁজুন
        </button>
      </form>
      {searched && (
        <p className="mt-5 rounded-xl bg-[#fffbeb] px-4 py-3 text-center text-sm font-semibold text-[#92400e] ring-1 ring-[#fbbf24]">
          অনলাইন ফলাফল অনুসন্ধান ব্যবস্থা শীঘ্রই চালু হচ্ছে। ফলাফলের জন্য কলেজ অফিসে যোগাযোগ করুন অথবা নোটিশ বোর্ড দেখুন।
        </p>
      )}
    </div>
  );
}
