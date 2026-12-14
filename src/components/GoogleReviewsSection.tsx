"use client";

import React, { useState } from "react";
import {
  BUSINESS_INFO,
  GOOGLE_REVIEWS,
  REVIEW_TOPICS,
  GoogleReview,
} from "@/data/business";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GoogleBadgeIcon,
  StarIcon,
} from "./Icons";
import { ScrollReveal3D } from "./ScrollReveal3D";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0D47D9] to-[#0F8A43] text-xs font-bold text-white">
              {getInitials(review.author)}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {review.author}
              </h3>
              <p className="text-[11px] text-slate-500">
                {review.badge ? `${review.badge} · ` : ""}
                {review.timeAgo}
              </p>
            </div>
          </div>
          <GoogleBadgeIcon className="h-5 w-5 shrink-0" />
        </div>

        <div
          className="mt-3 flex items-center gap-0.5 text-amber-400"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <StarIcon key={idx} className="h-4 w-4" />
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          &ldquo;{review.text}&rdquo;
        </p>

        {review.ownerReply && (
          <div className="mt-4 rounded-xl border-l-2 border-[#0F8A43] bg-emerald-50/60 p-3 text-xs text-slate-600">
            <p className="font-bold text-slate-800">
              Response from Movement 47 Physiotherapy ·{" "}
              <span className="font-normal text-slate-500">
                {review.ownerReply.timeAgo}
              </span>
            </p>
            <p className="mt-1">{review.ownerReply.text}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function GoogleReviewsSection() {
  const writtenReviews = GOOGLE_REVIEWS.filter(
    (r) => r.text !== "5-star Google rating."
  );
  const pageSize = 3;
  const totalPages = Math.ceil(writtenReviews.length / pageSize);
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = writtenReviews.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section id="google-reviews" className="bg-white py-16 sm:py-20">
      <ScrollReveal3D className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D47D9]">
              PATIENT STORIES · COIMBATORE
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06152B] sm:text-4xl">
              Trusted by Patients. Rated 5.0 ★ on Google.
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Real recoveries across spine care, shoulder rehab, post-surgery
              milestones, and sports conditioning.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-emerald-200 bg-emerald-50/50 px-5 py-3.5 md:self-auto">
            <GoogleBadgeIcon className="h-7 w-7" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold text-[#06152B]">
                  {BUSINESS_INFO.rating}
                </span>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-semibold text-[#0F8A43]">
                {BUSINESS_INFO.totalReviews} / {BUSINESS_INFO.totalReviews}{" "}
                Five-Star Google Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Review Topics Highlight Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Patients highlight:
          </span>
          {REVIEW_TOPICS.map((topic, idx) => (
            <span
              key={topic.label}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {topic.label}
              <span
                className={`text-[11px] font-bold ${
                  idx % 2 === 0 ? "text-[#0D47D9]" : "text-[#0F8A43]"
                }`}
              >
                {topic.count}
              </span>
            </span>
          ))}
        </div>

        {/* Carousel or Full Grid */}
        {!showAll ? (
          <div className="relative mt-8">
            <div className="grid gap-5 md:grid-cols-3">
              {visibleReviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>

            {/* Carousel Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#0D47D9] hover:text-[#0D47D9]"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#0F8A43] hover:text-[#0F8A43]"
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
                <div className="ml-2 flex items-center gap-1.5">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPage(idx)}
                      aria-label={`Show reviews page ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === page
                          ? "w-6 bg-gradient-to-r from-[#0D47D9] to-[#0F8A43]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="text-xs font-bold uppercase tracking-wider text-[#0D47D9] underline-offset-4 hover:underline"
              >
                Show All {BUSINESS_INFO.totalReviews} Google Reviews →
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {GOOGLE_REVIEWS.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
            <div className="mt-6 text-right">
              <button
                type="button"
                onClick={() => setShowAll(false)}
                className="text-xs font-bold uppercase tracking-wider text-[#0D47D9] underline-offset-4 hover:underline"
              >
                Back to Carousel View ↑
              </button>
            </div>
          </div>
        )}

        {/* 2 Google CTA Cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl bg-[#06152B] px-6 py-5 text-white transition hover:bg-[#0B2245]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <GoogleBadgeIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-bold">Write a Review</p>
                <p className="text-xs text-slate-300">
                  Share your Movement 47 experience on Google
                </p>
              </div>
            </div>
            <ArrowRightIcon className="h-5 w-5 text-blue-400 transition group-hover:translate-x-1" />
          </a>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#06152B] to-[#083833] px-6 py-5 text-white transition hover:brightness-110"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <GoogleBadgeIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-bold">View Google Reviews</p>
                <p className="text-xs text-slate-200">
                  Read all {BUSINESS_INFO.totalReviews} five-star reviews on
                  Google Maps
                </p>
              </div>
            </div>
            <ArrowRightIcon className="h-5 w-5 text-emerald-400 transition group-hover:translate-x-1" />
          </a>
        </div>
      </ScrollReveal3D>
    </section>
  );
}
