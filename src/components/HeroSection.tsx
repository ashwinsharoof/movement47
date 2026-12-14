"use client";

import React, { useState } from "react";
import { BUSINESS_INFO } from "@/data/business";
import {
  ActivityIcon,
  ArrowRightIcon,
  CalendarIcon,
  DumbbellIcon,
  GoogleBadgeIcon,
  HeartPulseIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
} from "./Icons";
import { HeroClinicVisual } from "./ClinicVisuals";
import { BookingModal } from "./BookingModal";

const HERO_PILLARS = [
  { label: "Pain Reset", Icon: HeartPulseIcon, tone: "blue" },
  { label: "Injury Rehab", Icon: ActivityIcon, tone: "green" },
  { label: "Post-Surgery", Icon: ShieldIcon, tone: "blue" },
  { label: "Strength & Sport", Icon: DumbbellIcon, tone: "green" },
] as const;

export function HeroSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-x-clip bg-gradient-to-b from-blue-50/60 via-white to-emerald-50/40 py-12 sm:py-16 lg:py-20">
        {/* Subtle Blue-Green editorial wave backdrop */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-60"
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 160 C 320 40, 620 260, 1440 80"
            stroke="#DBEAFE"
            strokeWidth="2"
          />
          <path
            d="M0 540 C 480 410, 920 640, 1440 420"
            stroke="#D1FAE5"
            strokeWidth="2.5"
          />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                {BUSINESS_INFO.tagline}
              </span>
              <a
                href="#google-reviews"
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-emerald-400"
              >
                <GoogleBadgeIcon className="h-3.5 w-3.5" />
                <span className="font-bold text-slate-900">
                  {BUSINESS_INFO.rating}
                </span>
                <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-slate-500">
                  ({BUSINESS_INFO.totalReviews} Google Reviews)
                </span>
              </a>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#06152B] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Freedom To
              <span className="mt-1 block bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] bg-clip-text font-serif italic font-semibold text-transparent">
                Movement.
                <svg
                  className="mt-1 h-3 w-56 sm:w-64"
                  viewBox="0 0 260 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="heroUnderline"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#0D47D9" />
                      <stop offset="100%" stopColor="#0F8A43" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 10 C 65 2, 175 2, 257 9"
                    stroke="url(#heroUnderline)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Welcome to{" "}
              <span className="font-bold text-[#06152B]">
                Movement 47 Physiotherapy
              </span>{" "}
              in R.S. Puram, Coimbatore—where clinical physiotherapy meets
              exercise and sports science to turn recovery into lifelong
              strength.
            </p>

            {/* 4 circular blue/green icon badges */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
              {HERO_PILLARS.map(({ label, Icon, tone }) => {
                const isBlue = tone === "blue";
                return (
                  <div
                    key={label}
                    className={`flex flex-col items-center rounded-2xl border bg-white p-3 text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md ${
                      isBlue
                        ? "border-blue-100 hover:border-blue-300"
                        : "border-emerald-100 hover:border-emerald-300"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border ${
                        isBlue
                          ? "border-blue-200 bg-blue-50 text-[#0D47D9]"
                          : "border-emerald-200 bg-emerald-50 text-[#0F8A43]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-2.5 text-xs font-semibold leading-snug text-slate-800">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
              >
                <CalendarIcon className="h-4 w-4" />
                Book Appointment
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <a
                href="#recovery-3d"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-[#0D47D9] transition hover:border-blue-400 hover:bg-blue-50"
              >
                Explore 3D Recovery
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-600 bg-white px-5 py-3 text-sm font-bold text-[#0F8A43] transition hover:bg-emerald-50"
              >
                <PhoneIcon className="h-4 w-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <HeroClinicVisual />
          </div>
        </div>
      </section>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
