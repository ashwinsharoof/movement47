"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";

export function TransformationsStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [fiveStarPct, setFiveStarPct] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 32;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setFiveStarPct(Math.round(100 * progress));
      setReviewCount(Math.round(BUSINESS_INFO.totalReviews * progress));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-r from-[#06152B] via-[#0B2347] to-[#083833] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            PROVEN PATIENT TRUST
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Outcomes Built on Clarity &amp; Consistency.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Every session tracks real functional progress—guided by active
            rehabilitation, sports science, and 1-on-1 clinical support.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-blue-400/20 bg-white/[0.04] p-7 backdrop-blur sm:p-9">
            <p className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
              {fiveStarPct}%
            </p>
            <p className="mt-3 text-lg font-bold text-white">
              Five-Star Google Rating ({BUSINESS_INFO.rating} / 5.0)
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Verified Google Business Profile Patient Satisfaction
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-400/20 bg-white/[0.04] p-7 backdrop-blur sm:p-9">
            <p className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
              {reviewCount}/{BUSINESS_INFO.totalReviews}
            </p>
            <p className="mt-3 text-lg font-bold text-white">
              5-Star Patient Reviews
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Across Spine, Shoulder, Knee, Ankle &amp; Post-Surgery Rehab
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
