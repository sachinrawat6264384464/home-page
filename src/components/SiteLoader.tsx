"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Refined architectural preloader on a clean white canvas featuring a smooth
 * light-wipe reveal of the Harish brand emblem, followed by two sliding
 * architectural window panels parting cleanly from center to unveil the site.
 */
export function SiteLoader() {
  const [contentSettling, setContentSettling] = useState(false);
  const [windowOpening, setWindowOpening] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const settleTimer = window.setTimeout(() => {
      setContentSettling(true);
    }, 2150);

    const openWindowTimer = window.setTimeout(() => {
      setWindowOpening(true);
    }, 2320);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3050);

    return () => {
      window.clearTimeout(settleTimer);
      window.clearTimeout(openWindowTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Harish Sanitation Group"
      className={`fixed inset-0 z-[9999] flex items-center justify-center px-6 overflow-hidden select-none ${
        windowOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Left Architectural Sliding Window Panel */}
      <div
        className={`fixed inset-y-0 left-0 w-1/2 bg-white transition-transform duration-[720ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform ${
          windowOpening
            ? "-translate-x-full border-r border-[#E7DDD2] shadow-[16px_0_40px_rgba(0,0,0,0.12)]"
            : "translate-x-0 border-r border-transparent"
        }`}
      />

      {/* Right Architectural Sliding Window Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-1/2 bg-white transition-transform duration-[720ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform ${
          windowOpening
            ? "translate-x-full border-l border-[#E7DDD2] shadow-[-16px_0_40px_rgba(0,0,0,0.12)]"
            : "translate-x-0 border-l border-transparent"
        }`}
      />

      {/* Center Warm Architectural Light Ambient Wash + Harish Emblem */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-300 ease-out ${
          contentSettling
            ? "opacity-0 scale-[0.985]"
            : "opacity-100 scale-100"
        }`}
      >
        {/* Subtle warm daylight radial glow on white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[220px] sm:w-[460px] sm:h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,118,43,0.12)_0%,rgba(247,178,103,0.06)_48%,transparent_76%)] animate-loader-bloom"
        />

        {/* Crisp Horizontal Light-Wipe Reveal of Harish Brand Logo */}
        <div className="relative overflow-hidden px-3 py-2 animate-loader-wipe">
          <Image
            src="/harish-brand-logo.png"
            alt="Harish — Serving You With Integrity Since '89"
            width={242}
            height={68}
            priority
            className="w-[205px] sm:w-[270px] h-auto"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-loader-sheen"
          />
        </div>

        {/* Clean Razor-Thin Architectural Copper Rule */}
        <div className="mt-5 w-28 sm:w-36 h-[1.5px] bg-[#1F1F1F]/10 overflow-hidden">
          <div className="h-full w-full scale-x-0 bg-[#E2762B] animate-loader-rule" />
        </div>
      </div>
    </div>
  );
}
