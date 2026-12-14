"use client";

import React, { useState } from "react";
import { REHAB_PROGRAMS } from "@/data/business";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CalendarIcon,
} from "@/components/Icons";
import { SpecialtyArtwork } from "@/components/ClinicVisuals";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal3D } from "@/components/ScrollReveal3D";

export default function RehabProgramsPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bookingTopic, setBookingTopic] = useState<string | null>(null);
  const active = REHAB_PROGRAMS[selectedIdx];

  return (
    <>
      <div className="bg-white">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06152B] via-[#0A2547] to-[#083833] py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              MOVEMENT 47 PERFORMANCE &amp; REHAB
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Train With Purpose.{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-serif italic text-transparent">
                Make Every Rep Count.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-200">
              Pre-planned, milestone-tracked rehabilitation tracks blending
              clinical physiotherapy with exercise and sports science.
            </p>
          </div>
        </section>

        <section className="bg-gradient-to-b from-blue-50/40 via-slate-50 to-white py-14 sm:py-16">
          <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D47D9]">
              CHOOSE YOUR RECOVERY TRACK
            </p>

            {/* 01-06 Track Selector */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {REHAB_PROGRAMS.map((prog, idx) => {
                const isActive = idx === selectedIdx;
                return (
                  <button
                    key={prog.number}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? "border-blue-400 bg-white shadow-md ring-1 ring-blue-500/15"
                        : "border-slate-200 bg-white/80 hover:border-emerald-300 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {prog.number}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isActive ? "text-[#0D47D9]" : "text-slate-900"
                        }`}
                      >
                        {prog.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {prog.focus}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Program Detail Card */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-md">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col justify-between bg-gradient-to-br from-[#06152B] via-[#0B2347] to-[#083833] p-7 text-white lg:col-span-5 sm:p-9">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                        Track {active.number}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
                        {active.format}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                      {active.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-emerald-300">
                      Focus: {active.focus}
                    </p>

                    <div className="mt-6">
                      <SpecialtyArtwork number={active.number} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => setBookingTopic(active.title)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110"
                    >
                      <CalendarIcon className="h-4 w-4" />
                      Enroll in This Track
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-6 p-7 lg:col-span-7 sm:p-9">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D47D9]">
                      01 WHAT WE DO
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {active.whatWeDo}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F8A43]">
                      02 WHO IS IT FOR?
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {active.whoIsItFor}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#06152B]">
                      What You Get
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {active.whatYouGet.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0F8A43]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-l-4 border-[#0D47D9] pl-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      The Goal
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {active.goal}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal3D>
        </section>
      </div>

      <BookingModal
        open={bookingTopic !== null}
        onClose={() => setBookingTopic(null)}
        contextTopic={bookingTopic ?? undefined}
      />
    </>
  );
}
