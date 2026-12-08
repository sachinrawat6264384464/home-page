"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen one-time intro loader displaying the Harish brand logo for 3 seconds
 * when the site first opens in the browser.
 */
export function SiteLoader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 2600);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Harish Sanitation Group"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0E14] px-6 transition-opacity duration-400 ease-out ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="animate-hero-fade-up">
          <Image
            src="/harish-footer-logo.png"
            alt="Harish — Serving You With Integrity Since '89"
            width={236}
            height={65}
            priority
            className="w-[210px] sm:w-[270px] h-auto"
          />
        </div>

        {/* Smooth 2.6s progress bar inside the 3-second intro */}
        <div className="mt-7 w-44 sm:w-56 h-[2.5px] rounded-full bg-white/15 overflow-hidden">
          <div className="h-full bg-[#E2762B] rounded-full animate-loader-bar" />
        </div>
      </div>
    </div>
  );
}
