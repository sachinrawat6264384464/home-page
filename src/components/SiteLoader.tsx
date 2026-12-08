"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen one-time architectural intro preloader displaying the Harish
 * emblem with spotlight aura, metallic shimmer sweep, live percentage gauge,
 * and a split-curtain reveal lasting 3 seconds on initial load.
 */
export function SiteLoader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const duration = 2350;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out synced with .animate-loader-bar
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2450);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3000);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Harish Sanitation Group"
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden pointer-events-auto select-none"
    >
      {/* Top & bottom architectural curtains that split apart on exit */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#07090E] transition-transform duration-[550ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          exiting ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E2762B]/60 to-transparent transition-opacity duration-300 ${
            exiting ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#07090E] transition-transform duration-[550ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          exiting ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E2762B]/60 to-transparent transition-opacity duration-300 ${
            exiting ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Subtle architectural frame brackets & ambient backdrop */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Soft warm copper & crimson ambient glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-[radial-gradient(circle,rgba(226,118,43,0.18)_0%,rgba(139,30,36,0.08)_42%,transparent_72%)] animate-loader-glow" />

        {/* Subtle rotating architectural orbit ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] opacity-25 animate-loader-orbit"
        >
          <circle
            cx="200"
            cy="200"
            r="176"
            fill="none"
            stroke="#E2762B"
            strokeWidth="0.75"
            strokeDasharray="4 10"
          />
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="0.5"
            strokeDasharray="48 16 6 16"
          />
        </svg>

        {/* Four architectural corner hairline brackets */}
        <span className="absolute top-6 left-6 sm:top-10 sm:left-10 w-6 h-6 border-t border-l border-[#E2762B]/45" />
        <span className="absolute top-6 right-6 sm:top-10 sm:right-10 w-6 h-6 border-t border-r border-[#E2762B]/45" />
        <span className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 w-6 h-6 border-b border-l border-[#E2762B]/45" />
        <span className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-6 h-6 border-b border-r border-[#E2762B]/45" />
      </div>

      {/* Centerpiece emblem, shimmer sweep & precision progress gauge */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 transition-all duration-[350ms] ease-out ${
          exiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
        {/* Heritage Eyebrow */}
        <div className="mb-5 flex items-center gap-3">
          <span className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#E2762B]/80 animate-loader-line" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E2762B]" />
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.34em] uppercase text-[#F4C095]">
            Est. 1989
          </span>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E2762B]" />
          <span className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#E2762B]/80 animate-loader-line" />
        </div>

        {/* Harish Logo with Blur-to-Sharp Entrance + Metallic Shimmer Glint */}
        <div className="relative overflow-hidden px-3 py-2 animate-loader-logo">
          <Image
            src="/harish-footer-logo.png"
            alt="Harish — Serving You With Integrity Since '89"
            width={236}
            height={65}
            priority
            className="w-[220px] sm:w-[295px] h-auto drop-shadow-[0_10px_28px_rgba(226,118,43,0.18)]"
          />

          {/* Diagonal light shimmer sweep across logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-loader-shimmer"
          />
        </div>

        {/* Subtitle */}
        <p className="mt-3 text-[9px] sm:text-[10px] font-medium tracking-[0.32em] uppercase text-white/55 text-center">
          Harish Sanitation Group
        </p>

        {/* Architectural Progress Track + Live Percentage */}
        <div className="mt-8 w-56 sm:w-72">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[9px] tracking-[0.26em] uppercase text-white/40">
              Curating Spaces
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#F29C5E] tabular-nums">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          <div className="relative h-[2px] w-full rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#8B1E24] via-[#E2762B] to-[#F7B267] animate-loader-bar" />
            <span
              aria-hidden="true"
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FFD7AE] shadow-[0_0_12px_3px_rgba(226,118,43,0.9)] animate-loader-spark"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
