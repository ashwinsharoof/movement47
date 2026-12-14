"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollReveal3DProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal3D({
  children,
  className = "",
  delayMs = 0,
}: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`perspective-1200 ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0) rotateX(0deg) scale(1)"
          : "translate3d(0, 36px, -40px) rotateX(9deg) scale(0.97)",
        transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
}
