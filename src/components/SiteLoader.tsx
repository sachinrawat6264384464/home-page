"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen one-time intro preloader on a clean white canvas featuring an
 * overhead architectural pendant light illuminating the Harish emblem,
 * followed by a double-leaf French window opening reveal into the hero scene.
 */
export function SiteLoader() {
  const [contentFading, setContentFading] = useState(false);
  const [windowOpening, setWindowOpening] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeContentTimer = window.setTimeout(() => {
      setContentFading(true);
    }, 2200);

    const openWindowTimer = window.setTimeout(() => {
      setWindowOpening(true);
    }, 2400);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3150);

    return () => {
      window.clearTimeout(fadeContentTimer);
      window.clearTimeout(openWindowTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Harish Sanitation Group"
      style={{ perspective: "1800px" }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 overflow-hidden select-none ${
        windowOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Left Window Shutter */}
      <div
        style={{
          transformOrigin: "left center",
          transform: windowOpening ? "rotateY(96deg)" : "rotateY(0deg)",
          opacity: windowOpening ? 0.15 : 1,
        }}
        className={`fixed inset-y-0 left-0 w-1/2 bg-white transition-[transform,opacity,box-shadow,border-color] duration-[720ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          windowOpening
            ? "border-r border-[#E4DBD1] shadow-[18px_0_48px_rgba(0,0,0,0.28)]"
            : "border-r border-transparent"
        }`}
      />

      {/* Right Window Shutter */}
      <div
        style={{
          transformOrigin: "right center",
          transform: windowOpening ? "rotateY(-96deg)" : "rotateY(0deg)",
          opacity: windowOpening ? 0.15 : 1,
        }}
        className={`fixed inset-y-0 right-0 w-1/2 bg-white transition-[transform,opacity,box-shadow,border-color] duration-[720ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          windowOpening
            ? "border-l border-[#E4DBD1] shadow-[-18px_0_48px_rgba(0,0,0,0.28)]"
            : "border-l border-transparent"
        }`}
      />

      {/* Overhead Architectural Pendant Fixture & Harish Emblem */}
      <div
        className={`relative z-20 flex flex-col items-center w-full max-w-[460px] transition-all duration-300 ease-out ${
          contentFading ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
        }`}
      >
        <div className="relative z-20 flex flex-col items-center animate-loader-cord">
          {/* Thin architectural suspension rod/cord */}
          <div className="w-[1.5px] h-16 sm:h-24 bg-gradient-to-b from-transparent via-[#222222]/45 to-[#1F1F1F]" />

          {/* Minimalist Matte Pendant Lamp Shade + Warm Igniting Bulb */}
          <svg
            aria-hidden="true"
            width="84"
            height="44"
            viewBox="0 0 84 44"
            className="block -mt-[1px] overflow-visible"
          >
            {/* Brass socket collar */}
            <rect x="37" y="0" width="10" height="7" rx="1.5" fill="#C96A24" />
            {/* Sleek architectural dome shade */}
            <path
              d="M36 7 H48 C56 13 69 24 76 34 H8 C15 24 28 13 36 7 Z"
              fill="#1E1E1E"
            />
            {/* Warm copper inner rim */}
            <line
              x1="10"
              y1="34"
              x2="74"
              y2="34"
              stroke="#E2762B"
              strokeWidth="1.5"
            />
            {/* Warm bulb filament glow peeking underneath */}
            <ellipse
              cx="42"
              cy="36"
              rx="10"
              ry="4.5"
              fill="#F7B267"
              className="animate-loader-bulb"
            />
          </svg>
        </div>

        {/* Soft Downward Warm Cone of Architectural Light */}
        <div
          aria-hidden="true"
          style={{ clipPath: "polygon(43% 0%, 57% 0%, 100% 100%, 0% 100%)" }}
          className="pointer-events-none -mt-2 w-[320px] sm:w-[440px] h-[230px] sm:h-[260px] bg-gradient-to-b from-[#F5A35C]/35 via-[#FFE4C4]/25 to-transparent blur-xl animate-loader-beam"
        />

        {/* Harish Brand Logo centered right inside the warm light pool */}
        <div className="relative z-10 -mt-[175px] sm:-mt-[195px] flex flex-col items-center">
          <div className="relative overflow-hidden px-3 py-2 animate-loader-logo">
            <Image
              src="/harish-brand-logo.png"
              alt="Harish — Serving You With Integrity Since '89"
              width={242}
              height={68}
              priority
              className="w-[205px] sm:w-[270px] h-auto"
            />

            {/* Soft warm light reflection sweep across the emblem */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-loader-shimmer"
            />
          </div>

          {/* Minimal sleek warm copper progress hairline (no numbers) */}
          <div className="mt-6 w-28 sm:w-36 h-[2px] rounded-full bg-[#1A1A1A]/10 overflow-hidden">
            <div className="h-full w-full scale-x-0 rounded-full bg-[#E2762B] animate-loader-hairline" />
          </div>
        </div>
      </div>
    </div>
  );
}
