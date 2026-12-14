import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import { ScrollReveal3D } from "./ScrollReveal3D";

const ACTION_CARDS = [
  {
    step: "01",
    tag: "ASSESS",
    title: "Root-Cause Movement Screening",
    description:
      "Pinpoint the exact mechanical load, joint restriction, or posture habit behind your discomfort—zero guesswork.",
    metric: "Spine · Shoulder · Knee · Ankle",
    tone: "blue",
  },
  {
    step: "02",
    tag: "EDUCATE",
    title: "Clear Clinical Guidance",
    description:
      "Plain-language clarity on your condition, imaging, and daily habits so every exercise feels purposeful.",
    metric: "1-on-1 Therapist Clarity",
    tone: "green",
  },
  {
    step: "03",
    tag: "REBUILD",
    title: "Pre-Planned Progressive Loading",
    description:
      "Modern equipment and exercise progressions tuned session by session as your strength and range climb.",
    metric: "Active Exercise Therapy",
    tone: "blue",
  },
  {
    step: "04",
    tag: "PERFORM",
    title: "Independent Strength & Sport",
    description:
      "Return confidently to desk work, lifting, calisthenics, and everyday life without fear of re-injury.",
    metric: "Make the World Move Better",
    tone: "green",
  },
] as const;

export function MovementShowcase() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D47D9]">
              MOVEMENT IN ACTION
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B] sm:text-4xl">
              How Every Session Moves You Forward.
            </h2>
            <p className="mt-2 text-base text-slate-600">
              How Akhilan and Elakkiyaa turn temporary relief into lasting
              strength—one structured milestone at a time.
            </p>
          </div>
          <Link
            href="/rehab-programs"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F8A43] hover:underline"
          >
            Explore Rehab Programs
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="perspective-1200 mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACTION_CARDS.map((card) => {
            const isBlue = card.tone === "blue";
            return (
              <div
                key={card.step}
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#06152B] via-[#0B2347] to-[#083833] p-6 text-white shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <svg
                  className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 opacity-25 transition duration-500 group-hover:rotate-12 group-hover:opacity-50"
                  viewBox="0 0 180 180"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="64"
                    stroke={isBlue ? "#3B82F6" : "#10B981"}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <circle cx="90" cy="90" r="42" stroke="#FFFFFF" strokeWidth="1" />
                </svg>

                <div className="relative flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold ${
                      isBlue ? "bg-[#0D47D9]" : "bg-[#0F8A43]"
                    }`}
                  >
                    {card.step}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.18em] ${
                      isBlue
                        ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                        : "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>

                <div className="relative mt-8">
                  <h3 className="text-xl font-bold leading-snug text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {card.description}
                  </p>
                </div>

                <div className="relative mt-6 border-t border-white/10 pt-3">
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      isBlue ? "text-blue-300" : "text-emerald-300"
                    }`}
                  >
                    {card.metric}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal3D>
    </section>
  );
}
