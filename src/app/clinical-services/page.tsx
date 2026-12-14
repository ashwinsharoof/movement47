"use client";

import React, { useState } from "react";
import { BUSINESS_INFO, CLINICAL_SERVICES } from "@/data/business";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal3D } from "@/components/ScrollReveal3D";

const CATEGORIES = [
  "All Services",
  "Spine & Nerve",
  "Joint & Sports Rehab",
  "Post-Surgery & Pain",
  "Strength & Conditioning",
] as const;

const PILLARS = [
  { num: "01", label: "Assessment" },
  { num: "02", label: "Education" },
  { num: "03", label: "Root Cause" },
  { num: "04", label: "Active Loading" },
  { num: "05", label: "Progression" },
  { num: "06", label: "Function" },
];

export default function ClinicalServicesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All Services");
  const [viewMode, setViewMode] = useState<"showcase" | "matrix">("showcase");
  const [bookingTopic, setBookingTopic] = useState<string | null>(null);

  const filtered =
    selectedCategory === "All Services"
      ? CLINICAL_SERVICES
      : CLINICAL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <>
      <div className="bg-white">
        {/* Keep Clinical Services heading intact */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06152B] via-[#0A2547] to-[#083833] py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              MOVEMENT 47 CARE PATHWAYS
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Clinical Services Built Around{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-serif italic text-transparent">
                Active Recovery.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
              Every service at Movement 47 Physiotherapy replaces temporary
              passive fixes with precision assessment, modern equipment, and
              tailored active exercise rehabilitation.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-slate-100">
                No generic exercise sheets
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-slate-100">
                No one-size-fits-all protocols
              </span>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-emerald-200">
                Program adjusted to symptoms &amp; goals
              </span>
            </div>

            {/* 6 Pillars */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {PILLARS.map((p, idx) => (
                <div
                  key={p.num}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur"
                >
                  <span
                    className={`text-xs font-extrabold ${
                      idx % 2 === 0 ? "text-blue-300" : "text-emerald-300"
                    }`}
                  >
                    {p.num}
                  </span>
                  <p className="mt-1 text-sm font-bold text-white">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filter & Catalog */}
        <section className="bg-gradient-to-b from-blue-50/40 via-slate-50 to-white py-14 sm:py-16">
          <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === "All Services"
                      ? CLINICAL_SERVICES.length
                      : CLINICAL_SERVICES.filter((s) => s.category === cat)
                          .length;
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] text-white shadow-xs"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex self-start rounded-full border border-slate-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("showcase")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    viewMode === "showcase"
                      ? "bg-[#06152B] text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Showcase Studio
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("matrix")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    viewMode === "matrix"
                      ? "bg-[#06152B] text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Compact Matrix
                </button>
              </div>
            </div>

            <div
              className={`mt-8 grid gap-6 ${
                viewMode === "showcase"
                  ? "md:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {filtered.map((service, idx) => {
                const isBlue = idx % 2 === 0;
                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                      </div>

                      <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>

                      {viewMode === "showcase" && (
                        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                          {service.approach.map((step) => (
                            <li
                              key={step}
                              className="flex items-start gap-2 text-xs font-medium text-slate-700"
                            >
                              <CheckCircleIcon
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  isBlue ? "text-[#0D47D9]" : "text-[#0F8A43]"
                                }`}
                              />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setBookingTopic(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D47D9] hover:text-[#0F8A43] hover:underline"
                      >
                        Ask About {service.title}
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom WhatsApp & Call CTA */}
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#06152B] via-[#0B2347] to-[#083833] p-8 text-white md:flex-row">
              <div>
                <h3 className="text-xl font-extrabold">
                  Unsure which rehabilitation pathway fits your symptoms?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Speak directly with Akhilan or Elakkiyaa at our R.S. Puram,
                  Coimbatore clinic.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F8A43] px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call Clinic
                </a>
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
