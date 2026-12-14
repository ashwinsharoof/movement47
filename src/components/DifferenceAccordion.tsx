"use client";

import React, { useState } from "react";
import { DIFFERENCE_ITEMS } from "@/data/business";
import { MinusIcon, PlusIcon } from "./Icons";
import { ScrollReveal3D } from "./ScrollReveal3D";

export function DifferenceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gradient-to-b from-blue-50/40 via-slate-50 to-white py-16 sm:py-20">
      <ScrollReveal3D className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F8A43]">
            THE MOVEMENT 47 DIFFERENCE
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B] sm:text-4xl">
            Why Movement 47 Stands Apart
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            A connected system uniting diagnostic precision, modern equipment,
            and active exercise science.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">
          {DIFFERENCE_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.number} className="transition">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-blue-50/40 sm:px-7"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-extrabold tracking-wider ${
                        isOpen ? "text-[#0D47D9]" : "text-slate-400"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-base font-bold text-slate-900 sm:text-lg">
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                      isOpen
                        ? "border-transparent bg-gradient-to-r from-[#0D47D9] to-[#0F8A43] text-white"
                        : "border-blue-300 text-[#0D47D9]"
                    }`}
                  >
                    {isOpen ? (
                      <MinusIcon className="h-4 w-4" />
                    ) : (
                      <PlusIcon className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pl-14 pr-12 text-sm leading-relaxed text-slate-600 sm:px-7 sm:pl-16">
                    {item.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal3D>
    </section>
  );
}
