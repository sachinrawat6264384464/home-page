"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen one-time intro preloader on a clean white canvas featuring an
 * overhead architectural pendant light switching on and casting a warm light
 * beam onto the Harish emblem, lasting 3 seconds on initial load.
 */
export function SiteLoader() {
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2450);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Harish Sanitation Group"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white px-6 overflow-hidden select-none transition-opacity duration-[550ms] ease-out ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Overhead Architectural Pendant Fixture anchored cleanly above center */}
      <div className="relative flex flex-col items-center w-full max-w-[460px]">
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
