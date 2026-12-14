"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  StarIcon,
} from "@/components/Icons";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal3D } from "@/components/ScrollReveal3D";

const METHOD_STEPS = [
  {
    num: "01",
    title: "Assess",
    desc: "Pinpoint the root cause behind your pain, stiffness, or loading limitation.",
    tone: "blue",
  },
  {
    num: "02",
    title: "Educate",
    desc: "Explain your condition clearly so you understand every exercise and milestone.",
    tone: "green",
  },
  {
    num: "03",
    title: "Rebuild",
    desc: "Progressively strengthen joints, spine, and movement control in our R.S. Puram clinic.",
    tone: "blue",
  },
  {
    num: "04",
    title: "Perform",
    desc: "Return independently to daily life, gym training, calisthenics, and sport without fear.",
    tone: "green",
  },
] as const;

export default function OurStoryPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <div className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06152B] via-[#0A2547] to-[#083833] py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                ABOUT MOVEMENT 47 PHYSIOTHERAPY
              </p>
              <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
                MOVEMENT IS MORE THAN EXERCISE.{" "}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-serif italic text-transparent">
                  IT IS INDEPENDENCE.
                </span>
              </h1>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-300">
                ASSESS · EDUCATE · REBUILD · {BUSINESS_INFO.tagline.toUpperCase()}
              </p>
            </div>

            <div className="relative h-28 w-44 shrink-0 overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
              <Image
                src={BUSINESS_INFO.logoPath}
                alt="Movement 47 — Make the World Move Better"
                fill
                className="object-contain p-1.5"
              />
            </div>
          </div>
        </section>

        {/* Founding Story */}
        <section className="py-16 sm:py-20">
          <ScrollReveal3D className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/50 via-white to-emerald-50/40 p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D47D9]">
                WHY MOVEMENT 47 WAS CREATED
              </p>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-8">
                {BUSINESS_INFO.bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Meet the Founders */}
            <div className="mt-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F8A43]">
                MEET THE FOUNDERS
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B]">
                Clinical Expertise &amp; Sports Science Together
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {BUSINESS_INFO.founders.map((founder, idx) => {
                  const isBlue = idx === 0;
                  return (
                    <div
                      key={founder.name}
                      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-extrabold text-white ${
                            isBlue ? "bg-[#0D47D9]" : "bg-[#0F8A43]"
                          }`}
                        >
                          {founder.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-xl font-extrabold text-slate-900">
                            {founder.name}
                          </h3>
                          <p
                            className={`text-xs font-bold ${
                              isBlue ? "text-[#0D47D9]" : "text-[#0F8A43]"
                            }`}
                          >
                            {founder.role}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        {founder.bio}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4-Step Method */}
            <div className="mt-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D47D9]">
                THE MOVEMENT 47 METHOD
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B]">
                From Temporary Relief to Long-Term Resilience
              </h2>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {METHOD_STEPS.map((step) => {
                  const isBlue = step.tone === "blue";
                  return (
                    <div
                      key={step.num}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
                    >
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                          isBlue ? "bg-[#0D47D9]" : "bg-[#0F8A43]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trust Summary & CTA */}
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#06152B] via-[#0B2347] to-[#083833] p-8 text-white md:flex-row md:items-center">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                  <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                  {BUSINESS_INFO.rating} Rating · {BUSINESS_INFO.totalReviews}{" "}
                  Five-Star Google Reviews
                </div>
                <h3 className="mt-3 text-2xl font-extrabold">
                  Visit us in R.S. Puram, Coimbatore
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircleIcon className="h-4 w-4 text-emerald-400" />
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
              >
                <CalendarIcon className="h-4 w-4" />
                Book Appointment
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </ScrollReveal3D>
        </section>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
