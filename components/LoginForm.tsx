"use client";

import { useState } from "react";

const ROLES = ["Admin", "Teacher", "Student", "Parent"] as const;

export default function LoginForm() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("Admin");
  const [tried, setTried] = useState(false);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
      <div className="grid grid-cols-4 gap-2 rounded-full bg-[#f1f5f9] p-1.5">
        {ROLES.map((r) => (
          <button
            key={r}
            onClick={() => { setRole(r); setTried(false); }}
            className={`rounded-full py-2.5 text-xs font-bold transition sm:text-sm ${role === r ? "bg-[#f59e0b] text-[#0b2447]" : "text-[#475569] hover:text-[#0f2a5a]"}`}
          >
            {r}
          </button>
        ))}
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => { e.preventDefault(); setTried(true); }}
      >
        <div>
          <label className="mb-1.5 block text-sm font-bold text-[#0f2a5a]">User ID</label>
          <input required placeholder={`${role} ID লিখুন`} className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-bold text-[#0f2a5a]">Password</label>
          <input required type="password" placeholder="পাসওয়ার্ড লিখুন" className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-sm text-[#0b2447] outline-none focus:border-[#1d4ed8]" />
        </div>
        <button type="submit" className="w-full rounded-full bg-[#f59e0b] px-6 py-3.5 text-sm font-bold text-[#0b2447] transition hover:brightness-105">
          লগইন করুন
        </button>
      </form>

      {tried && (
        <p className="mt-5 rounded-xl bg-[#fffbeb] px-4 py-3 text-center text-sm font-semibold text-[#92400e] ring-1 ring-[#fbbf24]">
          লগইন ব্যবস্থা শীঘ্রই চালু হচ্ছে। আপাতত লগইন করা যাবে না — প্রয়োজনে কলেজ অফিসে যোগাযোগ করুন।
        </p>
      )}

      <p className="mt-5 text-center text-xs leading-relaxed text-[#64748b]">
        {role} হিসেবে লগইন করতে কলেজ অফিস থেকে আপনার User ID ও পাসওয়ার্ড সংগ্রহ করুন।
      </p>
    </div>
  );
}
