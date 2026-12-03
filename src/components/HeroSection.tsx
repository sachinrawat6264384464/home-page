"use client";

import { useEffect, useState } from "react";
import { PendantLamps } from "./PendantLamps";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 900));
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const fadeOut = Math.max(0.2, 1 - scrollY / 750);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black flex items-center">
      {/* Two hanging geometric wire-cage pendant lights on the right with subtle scroll parallax */}
      <div
        className="animate-hero-lamp pointer-events-none absolute inset-0"
        style={{
          transform: `translate3d(0, ${scrollY * 0.14}px, 0)`,
        }}
      >
        <PendantLamps variant="dark" />
      </div>

      {/* Left-aligned Hero Typography */}
      <div
        className="relative z-10 w-full px-5 min-[375px]:px-7 sm:px-12 md:px-0 md:pl-[10%] lg:pl-[16.2%] pt-[34vh] sm:pt-[38vh] md:pt-[17vh] pb-12 md:pb-0 transition-opacity duration-150"
        style={{
          transform: `translate3d(0, ${scrollY * 0.08}px, 0)`,
          opacity: fadeOut,
        }}
      >
        <div className="max-w-2xl">
          <h1 className="animate-hero-fade-up hero-glow text-white font-bold tracking-[-0.025em] leading-[1.06] text-[2.3rem] min-[375px]:text-[2.65rem] sm:text-[3.75rem] md:text-[clamp(3.2rem,5.6vw,6.25rem)]">
            <span className="block">Illuminate.</span>
            <span className="block">Inspire.</span>
            <span className="block">Elevate.</span>
          </h1>

          <p
            className="animate-hero-fade-up mt-5 sm:mt-7 md:mt-[clamp(1.6rem,2.4vw,2.35rem)] text-[#EDEDED] font-normal tracking-[-0.005em] leading-[1.42] text-[0.8rem] min-[375px]:text-[0.9rem] sm:text-[1.05rem] md:text-[clamp(0.95rem,1.32vw,1.35rem)]"
            style={{ animationDelay: "180ms" }}
          >
            Loreum ipsum sit amet
            <br />
            consecteture adipiscing elit sed diam
            <br />
            nonummy nibh
          </p>
        </div>
      </div>
    </section>
  );
}
