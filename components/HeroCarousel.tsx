"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/site";

export default function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  // Keep the previous slide's image mounted during the fade so the
  // crossfade still works, but never load all 5 hero images at once.
  const [prev, setPrev] = useState<number | null>(null);
  const total = HERO_SLIDES.length;

  const go = useCallback(
    (n: number) => {
      const next = ((n % total) + total) % total;
      if (next !== idx) setPrev(idx);
      setIdx(next);
    },
    [idx, total]
  );

  useEffect(() => {
    const t = setInterval(() => go(idx + 1), 6000);
    return () => clearInterval(t);
  }, [idx, go]);

  // Drop the previous slide's image shortly after the fade finishes.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 800);
    return () => clearTimeout(t);
  }, [prev]);

  const slide = HERO_SLIDES[idx];

  return (
    <section className="relative h-[480px] w-full overflow-hidden bg-[#0b1f4b] sm:h-[560px]">
      {HERO_SLIDES.map((s, i) => (
        <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== idx}>
          {(i === idx || i === prev) && (
            <Image src={s.image} alt={s.title} fill priority={i === 0} sizes="100vw" className="object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f4b]/90 via-[#0b1f4b]/55 to-transparent" />
        </div>
      ))}

      <div key={idx} className="hero-slide relative mx-auto flex h-full max-w-[1280px] flex-col justify-center px-4 sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#fbbf24]">{slide.kicker}</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          {slide.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{slide.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/admission/apply" className="rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#0b2447] transition hover:brightness-105">
            ভর্তির আবেদন করুন
          </Link>
          <Link href="/about" className="rounded-full border-2 border-white/70 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            কলেজ সম্পর্কে জানুন
          </Link>
        </div>
      </div>

      <button
        onClick={() => go(idx - 1)}
        aria-label="আগের স্লাইড"
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button
        onClick={() => go(idx + 1)}
        aria-label="পরের স্লাইড"
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.title}
            onClick={() => go(i)}
            aria-label={`স্লাইড ${i + 1}`}
            className={`h-2.5 rounded-full transition-colors ${i === idx ? "w-8 bg-[#f59e0b]" : "w-2.5 bg-white/60 hover:bg-white"}`}
          />
        ))}
      </div>
    </section>
  );
}
