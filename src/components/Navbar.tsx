"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BUSINESS_INFO } from "@/data/business";
import { CalendarIcon, MenuIcon, CloseIcon, PhoneIcon } from "./Icons";
import { BookingModal } from "./BookingModal";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "CLINICAL SERVICES", href: "/clinical-services" },
  { label: "REHAB PROGRAMS", href: "/rehab-programs" },
  { label: "OUR STORY", href: "/our-story" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/home";
    return pathname === href;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Movement 47 Physiotherapy Home"
          >
            <div className="relative h-11 w-16 overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-2xs">
              <Image
                src={BUSINESS_INFO.logoPath}
                alt="Movement 47 — Make the World Move Better"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#06152B]">
                Movement <span className="text-[#0D47D9]">4</span>
                <span className="text-[#0F8A43]">7</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F8A43]">
                Physiotherapy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-bold tracking-[0.12em] transition ${
                    active
                      ? "text-[#0D47D9]"
                      : "text-slate-700 hover:text-[#0F8A43]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-[#0D47D9]"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#0F8A43]" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
            >
              <CalendarIcon className="h-3.5 w-3.5" />
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold tracking-[0.12em] ${
                      active
                        ? "bg-blue-50 text-[#0D47D9]"
                        : "text-slate-700 hover:bg-emerald-50/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600 px-4 py-2.5 text-xs font-bold text-emerald-700"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setBookingOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <CalendarIcon className="h-3.5 w-3.5" />
                  Book Appointment
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
