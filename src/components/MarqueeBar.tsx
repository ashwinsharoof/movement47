import React from "react";
import { MARQUEE_CAPABILITIES } from "@/data/business";

export function MarqueeBar() {
  const repeated = [...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES];

 /* return (
    <div
      className="overflow-hidden bg-[#06152B] py-3.5 text-white"
      aria-label="Movement capabilities"
    >
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="px-4 text-xs font-bold tracking-[0.22em] text-slate-100 sm:text-[13px]">
              {item}
            </span>
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                idx % 2 === 0 ? "bg-blue-400" : "bg-emerald-400"
              }`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );*/
}
