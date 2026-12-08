"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen one-time architectural intro preloader displaying the Harish
 * emblem inside a glowing circular progress ring with metallic shimmer sweep
 * and a split-curtain reveal lasting 3 seconds on initial load.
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

      {/* Subtle architectural frame brackets & ambient glow */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Soft warm copper & crimson ambient glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(226,118,43,0.18)_0%,rgba(139,30,36,0.08)_44%,transparent_72%)] animate-loader-glow" />

        {/* Four architectural corner hairline brackets */}
        <span className="absolute top-6 left-6 sm:top-10 sm:left-10 w-6 h-6 border-t border-l border-[#E2762B]/45" />
        <span className="absolute top-6 right-6 sm:top-10 sm:right-10 w-6 h-6 border-t border-r border-[#E2762B]/45" />
        <span className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 w-6 h-6 border-b border-l border-[#E2762B]/45" />
        <span className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-6 h-6 border-b border-r border-[#E2762B]/45" />
      </div>

      {/* Centerpiece: Circular Progress Ring + Harish Logo */}
      <div
        className={`relative z-10 flex items-center justify-center w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] transition-all duration-[350ms] ease-out ${
          exiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
        {/* Circular Architectural SVG Progress Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient
              id="harishRingGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B1E24" />
              <stop offset="50%" stopColor="#E2762B" />
              <stop offset="100%" stopColor="#F7B267" />
            </linearGradient>

            <filter
              id="harishSparkGlow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle outer dotted orbit halo */}
          <g className="origin-[180px_180px] animate-loader-orbit opacity-35">
            <circle
              cx="180"
              cy="180"
              r="176"
              fill="none"
              stroke="#E2762B"
              strokeWidth="0.75"
              strokeDasharray="3 11"
            />
          </g>

          {/* Base track circle */}
          <circle
            cx="180"
            cy="180"
            r="166"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.09"
            strokeWidth="2"
          />

          {/* Subtle inner architectural hairline ring */}
          <circle
            cx="180"
            cy="180"
            r="154"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.07"
            strokeWidth="0.75"
            strokeDasharray="32 14 4 14"
          />

          {/* Animated circular progress stroke (0 -> 100%, no numbers) */}
          <circle
            cx="180"
            cy="180"
            r="166"
            fill="none"
            stroke="url(#harishRingGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1043"
            strokeDashoffset="1043"
            transform="rotate(-90 180 180)"
            className="animate-loader-circle"
          />

          {/* Glowing spark orbiting along the progress ring tip */}
          <g className="animate-loader-spark-orbit" filter="url(#harishSparkGlow)">
            <circle cx="180" cy="14" r="4" fill="#FFD7AE" />
          </g>
        </svg>

        {/* Centered Harish Logo + Shimmer Sweep */}
        <div className="relative flex flex-col items-center px-6">
          <div className="relative overflow-hidden px-2 py-1.5 animate-loader-logo">
            <Image
              src="/harish-footer-logo.png"
              alt="Harish — Serving You With Integrity Since '89"
              width={236}
              height={65}
              priority
              className="w-[185px] sm:w-[240px] h-auto drop-shadow-[0_10px_28px_rgba(226,118,43,0.18)]"
            />

            {/* Diagonal light shimmer sweep across logo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-loader-shimmer"
            />
          </div>

          <p className="mt-2 text-[8.5px] sm:text-[9.5px] font-medium tracking-[0.28em] uppercase text-white/55 text-center">
            Harish Sanitation Group
          </p>
        </div>
      </div>
    </div>
  );
}
