"use client";

import React, { useEffect, useRef, useState } from "react";
import { RECOVERY_STAGES_3D } from "@/data/business";
import { ActivityIcon, ArrowRightIcon, CheckCircleIcon } from "./Icons";
import { BookingModal } from "./BookingModal";

export function ScrollRecovery3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualStage, setManualStage] = useState<number | null>(null);
  const [bookingTopic, setBookingTopic] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) {
        setScrollProgress(0.35);
        return;
      }
      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const computedStage = Math.min(
    RECOVERY_STAGES_3D.length - 1,
    Math.floor(scrollProgress * RECOVERY_STAGES_3D.length)
  );
  const activeIdx = manualStage !== null ? manualStage : computedStage;
  const activeStage = RECOVERY_STAGES_3D[activeIdx];

  // Continuous 3D rotation & elevation driven by scroll progress
  const effectiveProgress =
    manualStage !== null
      ? (manualStage + 0.5) / RECOVERY_STAGES_3D.length
      : scrollProgress;

  const rotateY = -14 + effectiveProgress * 28; // -14deg -> +14deg
  const rotateX = 10 - effectiveProgress * 14; // +10deg -> -4deg
  const machineLift = Math.sin(effectiveProgress * Math.PI) * -10;
  const completionPct = Math.round(25 + activeIdx * 25);

  return (
    <>
      <section
        id="recovery-3d"
        className="relative overflow-x-clip bg-gradient-to-b from-[#06152B] via-[#0A1F3D] to-[#06152B] py-16 text-white sm:py-24"
      >
        {/* Ambient Blue & Green Aura */}
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />

        <div
          ref={containerRef}
          className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[185vh] lg:px-8"
        >
          {/* Sticky 3D Viewport */}
          <div className="lg:sticky lg:top-20">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  <ActivityIcon className="h-3.5 w-3.5" />
                  3D RECOVERY &amp; MODALITY ENGINE
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                  How Movement 47{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-serif italic text-transparent">
                    Rehabilitation Works.
                  </span>
                </h2>
                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  Watch how our physiotherapy technology and progressive loading
                  stages transform pain into confident strength.
                </p>
              </div>

              {/* Progress Indicator Pill */}
              <div className="flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 backdrop-blur md:self-auto">
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Recovery Sequence
                  </p>
                  <p className="text-sm font-extrabold text-emerald-400">
                    Stage {activeStage.step} / 04 · {completionPct}%
                  </p>
                </div>
                <div className="h-9 w-9 rounded-full border-2 border-blue-400/40 p-0.5">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-[11px] font-extrabold text-white">
                    {activeStage.step}
                  </div>
                </div>
              </div>
            </div>

            {/* 2-Column 3D Stage */}
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* LEFT: 3D Physiotherapy Machine Console */}
              <div className="perspective-1200 lg:col-span-6">
                <div
                  className="preserve-3d relative mx-auto max-w-lg rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/95 via-[#0B1F3A] to-[#08242E] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out sm:p-8"
                  style={{
                    transform: `rotateX(${rotateX.toFixed(
                      2,
                    )}deg) rotateY(${rotateY.toFixed(
                      2,
                    )}deg) translateY(${machineLift.toFixed(1)}px)`,
                  }}
                >
                  {/* 3D Depth Rim Highlight */}
                  <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/15" />

                  {/* Machine Top Bezel */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]" />
                      <span className="ml-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
                        M47 · Movement Prescription
                      </span>
                    </div>
                    <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-[10px] font-bold text-blue-300">
                      {activeStage.phase}
                    </span>
                  </div>

                  {/* 3D Isometric Physiotherapy Equipment SVG Rig */}
                  <div className="relative mt-5 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-b from-[#040D1A] to-[#091D34] p-4">
                    {/* Animated Scan Beam */}
                    <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-emerald-400/15 to-transparent" />

                    <img
                      src="/images/IMG_4170.jpeg"
                      alt="Movement 47 Clinic Interior"
                      className="mx-auto mt-12 w-full max-w-7xl rounded-xl object-cover shadow-lg sm:mt-16 lg:mt-20"
                    />
                  </div>

                  {/* Telemetry Footer inside 3D Console */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {activeStage.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {m.label}
                        </p>
                        <p className="mt-1 text-xs font-bold text-white">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT: 3D Recovery Content Stack */}
              <div className="perspective-1200 space-y-3.5 lg:col-span-6">
                {RECOVERY_STAGES_3D.map((stage, idx) => {
                  const isActive = idx === activeIdx;
                  const distance = idx - activeIdx;
                  const tiltX = isActive ? 0 : distance > 0 ? -5 : 5;
                  const translateZ = isActive ? 22 : -18;
                  const isBlue = stage.accentColor === "blue";

                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() =>
                        setManualStage(manualStage === idx ? null : idx)
                      }
                      className={`preserve-3d w-full rounded-2xl border p-5 text-left transition-all duration-500 ${
                        isActive
                          ? isBlue
                            ? "border-blue-400/70 bg-gradient-to-r from-blue-950/90 to-[#0B2245] shadow-[0_18px_45px_rgba(29,78,216,0.3)]"
                            : "border-emerald-400/70 bg-gradient-to-r from-emerald-950/85 to-[#0A292A] shadow-[0_18px_45px_rgba(16,185,129,0.25)]"
                          : "border-white/10 bg-white/[0.04] opacity-75 hover:opacity-100"
                      }`}
                      style={{
                        transform: `translateZ(${translateZ}px) rotateX(${tiltX}deg) scale(${
                          isActive ? 1.02 : 0.98
                        })`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                              isActive
                                ? isBlue
                                  ? "bg-blue-600 text-white"
                                  : "bg-emerald-600 text-white"
                                : "bg-white/10 text-slate-300"
                            }`}
                          >
                            {stage.step}
                          </span>
                          <div>
                            <p
                              className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                                isBlue ? "text-blue-300" : "text-emerald-300"
                              }`}
                            >
                              {stage.frequencyLabel} · {stage.machineMode}
                            </p>
                            <h3 className="mt-1 text-lg font-extrabold text-white">
                              {stage.title}
                            </h3>
                          </div>
                        </div>

                        {isActive && (
                          <CheckCircleIcon
                            className={`h-5 w-5 shrink-0 ${
                              isBlue ? "text-blue-400" : "text-emerald-400"
                            }`}
                          />
                        )}
                      </div>

                      {isActive && (
                        <div className="mt-3 border-t border-white/10 pl-14 pt-3">
                          <p className="text-sm leading-relaxed text-slate-200">
                            {stage.description}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-emerald-300">
                              {stage.subtitle}
                            </span>
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                setBookingTopic(stage.title);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/20"
                            >
                              Book This Phase
                              <ArrowRightIcon className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        open={bookingTopic !== null}
        onClose={() => setBookingTopic(null)}
        contextTopic={bookingTopic ?? undefined}
      />
    </>
  );
}
