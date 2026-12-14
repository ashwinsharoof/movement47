"use client";

import React, { useEffect } from "react";
import { BUSINESS_INFO } from "@/data/business";
import {
  CloseIcon,
  WhatsAppIcon,
  MessageIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
} from "./Icons";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  contextTopic?: string;
}

export function BookingModal({
  open,
  onClose,
  contextTopic,
}: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const prefilledText = contextTopic
    ? `Hello Movement 47 Physiotherapy, I would like to book an appointment regarding ${contextTopic}.`
    : "Hello Movement 47 Physiotherapy, I would like to book an appointment.";

  const whatsappUrl = `https://wa.me/919361105674?text=${encodeURIComponent(
    prefilledText
  )}`;
  const smsUrl = `sms:+919361105674?body=${encodeURIComponent(prefilledText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152B]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0D47D9] to-[#0F8A43]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment booking dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0D47D9]">
          {BUSINESS_INFO.name}
        </span>
        <h3
          id="booking-modal-title"
          className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
        >
          Book Your Appointment
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          {contextTopic
            ? `Schedule a 1-on-1 evaluation for ${contextTopic} with Akhilan or Elakkiyaa.`
            : "Connect directly with our R.S. Puram clinic team to schedule your assessment."}
        </p>

        <div className="mt-6 space-y-3">
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl bg-[#0F8A43] px-4 py-3.5 text-white shadow-sm transition hover:bg-emerald-700"
          >
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-sm font-semibold">Book via WhatsApp</p>
                <p className="text-xs text-emerald-100">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide">
              Fastest
            </span>
          </a>

          {/* SMS */}
          <a
            href={smsUrl}
            className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-3.5 text-slate-900 transition hover:bg-blue-50"
          >
            <div className="flex items-center gap-3">
              <MessageIcon className="h-5 w-5 shrink-0 text-[#0D47D9]" />
              <div>
                <p className="text-sm font-semibold">SMS / Text Message</p>
                <p className="text-xs text-slate-500">Send quick inquiry</p>
              </div>
            </div>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0D47D9] shadow-2xs">
              No WhatsApp needed
            </span>
          </a>

          {/* Call Directly */}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-between rounded-xl bg-[#06152B] px-4 py-3.5 text-white transition hover:bg-[#0D2345]"
          >
            <div className="flex items-center gap-3">
              <PhoneIcon className="h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold">Call Clinic Directly</p>
                <p className="text-xs text-slate-300">
                  {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneLocal})
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-300">
              Call →
            </span>
          </a>
        </div>

        <div className="mt-6 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <div className="flex items-start gap-2">
            <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F8A43]" />
            <span>{BUSINESS_INFO.hoursSummary}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D47D9]" />
            <span>{BUSINESS_INFO.address}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
