"use client";

import React, { useState } from "react";
import { CORE_SPECIALTIES } from "@/data/business";
import { ArrowRightIcon, CheckCircleIcon } from "./Icons";
import { SpecialtyArtwork } from "./ClinicVisuals";
import { BookingModal } from "./BookingModal";
import { ScrollReveal3D } from "./ScrollReveal3D";

export function CoreSpecialties() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [bookingTopic, setBookingTopic] = useState<string | null>(null);
  const active = CORE_SPECIALTIES[activeIdx];

  return (
    <>
      <section className="bg-gradient-to-b from-slate-50 via-blue-50/35 to-white py-16 sm:py-20">
        <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F8A43]">
              PATHWAYS TO RECOVERY
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B] sm:text-4xl">
              Specialized Rehab Pathways
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Evidence-based rehabilitation led by Akhilan and Elakkiyaa—built
              around the movements, workdays, and sports you want to return to.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Interactive 01-06 List */}
            <div className="space-y-3 lg:col-span-6">
              {CORE_SPECIALTIES.map((spec, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={spec.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition sm:p-5 ${
                      isActive
                        ? "border-blue-400/70 bg-white shadow-md ring-1 ring-blue-500/15"
                        : "border-slate-200/90 bg-white/80 hover:border-emerald-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                          isActive
                            ? "bg-gradient-to-br from-[#0D47D9] to-[#0F8A43] text-white"
                            : "border border-slate-300 bg-white text-slate-700 group-hover:border-[#0D47D9] group-hover:text-[#0D47D9]"
                        }`}
                      >
                        {spec.number}
                      </span>
                      <div>
                        <p
                          className={`text-base font-bold transition ${
                            isActive ? "text-[#0D47D9]" : "text-slate-900"
                          }`}
                        >
                          {spec.title}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-500">
                          {spec.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRightIcon
                      className={`h-4 w-4 shrink-0 transition ${
                        isActive
                          ? "translate-x-0.5 text-[#0F8A43]"
                          : "text-slate-400 group-hover:text-[#0D47D9]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Deep Blue-Emerald Showcase Card */}
            <div className="flex lg:col-span-6">
              <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#06152B] via-[#0B2347] to-[#083833] p-7 text-white shadow-xl sm:p-9">
                <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-emerald-500/20 blur-3xl" />

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0D47D9] to-[#0F8A43] text-sm font-extrabold text-white">
                      {active.number}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                      Movement 47 Pathway
                    </span>
                  </div>

                  <div className="mt-6">
                    <SpecialtyArtwork number={active.number} />
                  </div>

                  <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-emerald-300">
                    {active.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {active.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-100"
                      >
                        <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-400" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setBookingTopic(active.title)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110"
                  >
                    Consult on {active.title}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal3D>
      </section>

      <BookingModal
        open={bookingTopic !== null}
        onClose={() => setBookingTopic(null)}
        contextTopic={bookingTopic ?? undefined}
      />
    </>
  );
}
