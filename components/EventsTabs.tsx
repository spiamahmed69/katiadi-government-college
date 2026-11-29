"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PlaceholderBox } from "@/components/ui";
import { EVENTS } from "@/lib/site";

export default function EventsTabs() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");

  return (
    <>
      <div className="mb-8 flex gap-2">
        <button
          onClick={() => setTab("upcoming")}
          className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${tab === "upcoming" ? "bg-[#0f2a5c] text-white" : "bg-[#e2e8f0] text-[#475569] hover:bg-[#cbd5e1]"}`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setTab("past")}
          className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${tab === "past" ? "bg-[#0f2a5c] text-white" : "bg-[#e2e8f0] text-[#475569] hover:bg-[#cbd5e1]"}`}
        >
          Past
        </button>
      </div>

      {tab === "upcoming" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((e) => (
            <Link key={e.slug} href={`/events/${e.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e2e8f0] transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <Image src={e.image} alt={e.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-[#059669] px-3 py-1 text-xs font-bold text-white">Upcoming</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-[#0f2a5a] group-hover:text-[#1d4ed8]">{e.title}</h3>
                <p className="mt-2 text-xs font-semibold text-[#64748b]">{e.dateLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{e.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <PlaceholderBox title="অতীত ইভেন্টের তালিকা শীঘ্রই যুক্ত হচ্ছে" text="কলেজের অতীত অনুষ্ঠানগুলোর ছবি ও বিবরণ সংগ্রহের কাজ চলছে। শীঘ্রই এই ট্যাবে যুক্ত করা হবে।" />
      )}
    </>
  );
}
