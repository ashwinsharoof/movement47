import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";
import { PhoneIcon, MapPinIcon, ClockIcon, InstagramIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#06152B] text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-[#0D47D9] via-sky-400 to-[#0F8A43]" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-18 overflow-hidden rounded-xl bg-white p-1 shadow-sm">
                <Image
                  src={BUSINESS_INFO.logoPath}
                  alt="Movement 47 logo"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-base font-bold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs font-semibold italic text-emerald-400">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Evidence-based physical rehabilitation and sports science in R.S.
              Puram, Coimbatore — helping you rebuild, retrain, and move better
              every single day.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {BUSINESS_INFO.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400 hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-emerald-400" />
                  {s.label.split(" ")[1]?.replace(/[()]/g, "") ?? s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-emerald-300">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/clinical-services"
                  className="transition hover:text-emerald-300"
                >
                  Clinical Services
                </Link>
              </li>
              <li>
                <Link
                  href="/rehab-programs"
                  className="transition hover:text-emerald-300"
                >
                  Rehab Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/our-story"
                  className="transition hover:text-emerald-300"
                >
                  Our Story &amp; Founders
                </Link>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-emerald-300"
                >
                  Google Reviews (5.0 ★ · 20)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Visit &amp; Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition hover:text-white"
                >
                  {BUSINESS_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white transition hover:text-emerald-300"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                <div className="text-slate-400">
                  <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          <p>
            © 2026 {BUSINESS_INFO.name}. All Rights Reserved. ·{" "}
            <span className="italic text-emerald-300">
              {BUSINESS_INFO.tagline}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
