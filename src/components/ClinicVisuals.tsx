import React from "react";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";
import { StarIcon, ShieldIcon, ActivityIcon, DumbbellIcon } from "./Icons";

export function HeroClinicVisual() {
  return (
    <div className="perspective-1200 relative mx-auto w-full max-w-[540px] select-none">
      {/* Background Blue & Green curved swoosh */}
      <svg
        className="pointer-events-none absolute -right-4 -top-4 h-[108%] w-[108%]"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M90 420 C160 220, 310 120, 470 70"
          stroke="#0D47D9"
          strokeWidth="20"
          strokeLinecap="round"
          strokeOpacity="0.12"
        />
        <path
          d="M140 460 C230 280, 340 190, 480 155"
          stroke="#0F8A43"
          strokeWidth="3"
          strokeDasharray="6 8"
          strokeOpacity="0.28"
        />
      </svg>

      {/* Main 3D Floating Studio Card */}
      <div className="animate-float-3d relative overflow-hidden rounded-3xl border border-blue-200/40 bg-gradient-to-br from-[#06152B] via-[#0A2547] to-[#083B35] p-6 text-white shadow-[0_28px_70px_rgba(6,21,43,0.35)] sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.28) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-14 -left-14 h-52 w-52 rounded-full bg-blue-600/25 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-14 overflow-hidden rounded-lg bg-white p-0.5">
              <Image
                src={BUSINESS_INFO.logoPath}
                alt="Movement 47"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                R.S. Puram · Coimbatore
              </p>
              <h2 className="mt-0.5 text-base font-bold tracking-tight text-white">
                {BUSINESS_INFO.name}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur">
            <StarIcon className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-bold">{BUSINESS_INFO.rating}</span>
            <span className="text-xs text-slate-300">
              ({BUSINESS_INFO.totalReviews})
            </span>
          </div>
        </div>

        {/* Center biomechanical telemetry vector */}
        <div className="relative my-6 flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <svg
            viewBox="0 0 420 210"
            className="h-44 w-full sm:h-48"
            fill="none"
            aria-label="Active biomechanics and physiotherapy motion diagram"
          >
            <line
              x1="20"
              y1="176"
              x2="400"
              y2="176"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
            <line
              x1="60"
              y1="190"
              x2="360"
              y2="190"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Dynamic blue-to-green kinetic arc */}
            <defs>
              <linearGradient id="heroArcGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            <path
              d="M55 150 C 125 45, 255 30, 365 110"
              stroke="url(#heroArcGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M55 150 C 125 45, 255 30, 365 110"
              stroke="#A7F3D0"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />

            {/* Stylized active athlete silhouette */}
            <circle cx="215" cy="54" r="14" stroke="#FFFFFF" strokeWidth="2.5" />
            <path
              d="M210 68 L194 112 L160 165"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M194 112 L238 130 L262 168"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M204 82 L248 74 L276 58"
              stroke="#34D399"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M204 82 L168 98 L142 90"
              stroke="#60A5FA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Joint calibration rings */}
            <circle cx="194" cy="112" r="7" stroke="#3B82F6" strokeWidth="2" />
            <circle cx="238" cy="130" r="6" stroke="#10B981" strokeWidth="2" />
            <circle cx="248" cy="74" r="6" stroke="#6EE7B7" strokeWidth="2" />

            <rect
              x="24"
              y="22"
              width="126"
              height="30"
              rx="15"
              fill="rgba(29,78,216,0.28)"
              stroke="rgba(96,165,250,0.5)"
            />
            <text
              x="40"
              y="41"
              fill="#DBEAFE"
              fontSize="11"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              ROOT-CAUSE CARE
            </text>

            <rect
              x="274"
              y="132"
              width="130"
              height="30"
              rx="15"
              fill="rgba(16,185,129,0.22)"
              stroke="rgba(52,211,153,0.5)"
            />
            <text
              x="291"
              y="151"
              fill="#D1FAE5"
              fontSize="11"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              ACTIVE LOADING
            </text>
          </svg>
        </div>

        {/* 3 inset clinical focus cards */}
        <div className="relative grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <ActivityIcon className="h-4 w-4 text-blue-400" />
            <p className="mt-2 text-xs font-semibold text-white">Spine &amp; Disc</p>
            <p className="mt-0.5 text-[11px] text-slate-300">L4–L5 &amp; Cervical</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <DumbbellIcon className="h-4 w-4 text-emerald-400" />
            <p className="mt-2 text-xs font-semibold text-white">Sports Science</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Load &amp; Technique</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <ShieldIcon className="h-4 w-4 text-sky-300" />
            <p className="mt-2 text-xs font-semibold text-white">Post-Surgery</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Milestone Rehab</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SpecialtyArtwork({ number }: { number: string }) {
  return (
    <svg
      viewBox="0 0 280 140"
      className="h-28 w-full rounded-xl bg-white/[0.04] p-2"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${number}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D47D9" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0F8A43" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="272"
        height="132"
        rx="10"
        fill={`url(#grad-${number})`}
        stroke="rgba(255,255,255,0.14)"
      />
      <path
        d="M25 102 Q 95 25, 165 78 T 255 42"
        stroke="#34D399"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M25 112 Q 105 55, 175 94 T 255 68"
        stroke="rgba(147,197,253,0.45)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx="95" cy="60" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="165" cy="78" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="235" cy="48" r="5" fill="#FFFFFF" />
      <text
        x="22"
        y="34"
        fill="rgba(255,255,255,0.82)"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2"
        fontFamily="system-ui, sans-serif"
      >
        PATHWAY {number}
      </text>
    </svg>
  );
}
