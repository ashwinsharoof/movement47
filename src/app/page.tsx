import React from "react";
import { BUSINESS_INFO } from "@/data/business";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeBar } from "@/components/MarqueeBar";
import { ScrollRecovery3D } from "@/components/ScrollRecovery3D";
import { CoreSpecialties } from "@/components/CoreSpecialties";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { DifferenceAccordion } from "@/components/DifferenceAccordion";
import { TransformationsStats } from "@/components/TransformationsStats";
import { MovementShowcase } from "@/components/MovementShowcase";
import { ContactMapSection } from "@/components/ContactMapSection";
import { ScrollReveal3D } from "@/components/ScrollReveal3D";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBar />

      {/* Clinic Philosophy / Intro Statement */}
      <section className="bg-white py-16 sm:py-20">
        <ScrollReveal3D className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D47D9]">
            OUR BELIEF · {BUSINESS_INFO.tagline.toUpperCase()}
          </p>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-8">
            {BUSINESS_INFO.bioParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </ScrollReveal3D>
      </section>
      <img
        src="/images/IMG_4169.png"
        alt="Movement 47 Clinic Interior"
        className="mx-auto mt-12 w-full max-w-7xl rounded-xl object-cover shadow-lg sm:mt-16 lg:mt-20"
      />
      <br />
      <br />
      <br />
      <br />
      {/* Scroll-Driven 3D Physiotherapy Machine & Recovery Engine */}
      <ScrollRecovery3D />

      <CoreSpecialties />
      <GoogleReviewsSection />
      <DifferenceAccordion />
      <TransformationsStats />
      <MovementShowcase />
      <ContactMapSection />
    </>
  );
}
