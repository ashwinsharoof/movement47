import React from "react";
import { BUSINESS_INFO } from "@/data/business";
import {
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { ScrollReveal3D } from "./ScrollReveal3D";

export function ContactMapSection() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-slate-50 to-blue-50/40 py-16 sm:py-20"
    >
      <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F8A43]">
            VISIT MOVEMENT 47 · R.S. PURAM
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B] sm:text-4xl">
            Ready to Move Better Today?
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Google Map Embed */}
          <div className="overflow-hidden rounded-3xl border border-blue-200/70 bg-[#06152B] shadow-sm lg:col-span-6">
            <div className="relative h-full min-h-[380px] w-full">
              <iframe
                title="Movement 47 Physiotherapy location in R.S. Puram, Coimbatore"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="h-full min-h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-[#06152B]/90 px-4 py-3 text-white backdrop-blur">
                <div>
                  <p className="text-xs font-bold text-white">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-[11px] text-emerald-300">
                    Plus Code: {BUSINESS_INFO.plusCode}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:brightness-110"
                >
                  Open Maps ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clinic Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9 lg:col-span-6">
            <div>
              <blockquote className="border-l-4 border-[#0D47D9] pl-4 text-base font-medium italic leading-relaxed text-slate-800 sm:text-lg">
                &ldquo;Your body is not fragile, but resilient. With the right
                guidance, education, and effort, you can adapt, recover, and
                become stronger than before.&rdquo;
              </blockquote>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0D47D9]">
                    <MapPinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      {BUSINESS_INFO.address}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Plus Code: {BUSINESS_INFO.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0F8A43]">
                    <ClockIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Opening Hours
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      Monday – Saturday : 9:00 AM – 7:00 PM
                    </p>
                    <p className="text-xs text-slate-500">Sunday : Closed</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0D47D9]">
                    <PhoneIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone &amp; Appointments
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block text-base font-extrabold text-slate-900 transition hover:text-[#0D47D9]"
                    >
                      {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneLocal})
                    </a>
                    <p className="text-xs text-slate-500">
                      Founder: Akhilan (Physiotherapist &amp; Sports
                      Scientist) &amp; Co-Founder Elakkiyaa (Physiotherapist)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0D47D9] bg-white px-5 py-2.5 text-sm font-bold text-[#0D47D9] transition hover:bg-[#0D47D9] hover:text-white"
              >
                Get Directions
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F8A43] bg-[#0F8A43] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <PhoneIcon className="h-4 w-4" />
                Call Clinic
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#0F8A43]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal3D>
    </section>
  );
}
