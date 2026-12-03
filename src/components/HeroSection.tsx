"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PendantLamps } from "./PendantLamps";

export function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const darkHeroTextRef = useRef<HTMLDivElement | null>(null);
  const darknessSvgRef = useRef<SVGSVGElement | null>(null);
  const upperCutoutRef = useRef<SVGCircleElement | null>(null);
  const lowerCutoutRef = useRef<SVGCircleElement | null>(null);
  const litLampsRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const litHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const litSubtitleRef = useRef<HTMLParagraphElement | null>(null);
  const playBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      // Stage 1: Initial Hero dark-mode text fades out smoothly as scrolling starts
      tl.fromTo(
        darkHeroTextRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -18, duration: 0.28, ease: "power2.inOut" },
        0.04
      );

      // Stage 2: Lamps turn ON right in place over the dark silhouettes
      tl.fromTo(
        litLampsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: "power2.out" },
        0.06
      );

      // Stage 3: Light expands radially from both lamps across the entire Hero room
      tl.fromTo(
        upperCutoutRef.current,
        { attr: { r: 0 } },
        { attr: { r: 1750 }, duration: 0.68, ease: "power2.out" },
        0.12
      );

      tl.fromTo(
        lowerCutoutRef.current,
        { attr: { r: 0 } },
        { attr: { r: 1750 }, duration: 0.68, ease: "power2.out" },
        0.14
      );

      // Clear darkness curtain cleanly once light fills the room
      tl.to(
        darknessSvgRef.current,
        { opacity: 0, duration: 0.2, ease: "power1.out" },
        0.64
      );

      // Stage 4: Crompton top bar, illuminated left copy, and play button reveal with the light
      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
        0.34
      );

      tl.fromTo(
        litHeadingRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
        0.38
      );

      tl.fromTo(
        litSubtitleRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
        0.44
      );

      tl.fromTo(
        playBtnRef.current,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(1.3)" },
        0.5
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToStats = () => {
    document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={wrapperRef} className="relative h-[195vh] w-full bg-black">
      <section className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-black">
        {/* Lit Room Walls (hidden behind the SVG darkness curtain until lamps turn ON) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Left Warm Wall & Bulb Reflections */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: [
                "radial-gradient(circle at 64.5% 66%, rgba(255, 245, 224, 0.72) 0%, rgba(255, 223, 180, 0.32) 28%, rgba(255, 223, 180, 0) 58%)",
                "radial-gradient(circle at 75% 38%, rgba(255, 242, 218, 0.68) 0%, rgba(255, 220, 178, 0.28) 28%, rgba(255, 220, 178, 0) 56%)",
                "linear-gradient(106deg, #bfa691 0%, #cfb6a0 26%, #dfc8b3 52%, #ecd6bf 72%, #d8c2ae 83.5%, #e9cfb6 100%)",
              ].join(", "),
            }}
          />

          {/* Right Perpendicular Room Wall & Corner Seam */}
          <div
            className="hidden md:block absolute top-0 bottom-0 right-0 left-[83.5%]"
            style={{
              backgroundImage: [
                "radial-gradient(ellipse at 85% 52%, rgba(255, 249, 236, 0.8) 0%, rgba(255, 232, 202, 0.35) 42%, rgba(242, 204, 168, 0) 78%)",
                "linear-gradient(175deg, #f3d7bd 0%, #f9dec2 44%, #f4cfa9 74%, #e2bc9a 100%)",
              ].join(", "),
            }}
          />
          <div
            className="hidden md:block absolute top-0 bottom-0 left-[calc(83.5%-28px)] w-[28px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(128, 96, 72, 0) 0%, rgba(110, 80, 58, 0.14) 78%, rgba(92, 65, 45, 0.22) 100%)",
            }}
          />
        </div>

        {/* SVG Darkness Curtain: starts pitch black at scroll=0 and opens radially from both lamps */}
        <svg
          ref={darknessSvgRef}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="lamp-light-cutout" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="1" />
              <stop offset="30%" stopColor="#000000" stopOpacity="0.96" />
              <stop offset="60%" stopColor="#000000" stopOpacity="0.65" />
              <stop offset="84%" stopColor="#000000" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            <mask id="room-darkness-mask">
              <rect x="0" y="0" width="1000" height="1000" fill="#ffffff" />
              <circle
                ref={upperCutoutRef}
                cx="750"
                cy="360"
                r="0"
                fill="url(#lamp-light-cutout)"
              />
              <circle
                ref={lowerCutoutRef}
                cx="645"
                cy="640"
                r="0"
                fill="url(#lamp-light-cutout)"
              />
            </mask>
          </defs>

          <rect
            x="0"
            y="0"
            width="1000"
            height="1000"
            fill="#000000"
            mask="url(#room-darkness-mask)"
          />
        </svg>

        {/* Base Unlit Dark Pendant Lamps (visible immediately at scroll=0) */}
        <div className="animate-hero-lamp pointer-events-none absolute inset-0">
          <PendantLamps variant="dark" />
        </div>

        {/* Lit Pendant Lamps (copper sockets, glowing bulbs, wall shadows fade on in place) */}
        <div
          ref={litLampsRef}
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          <PendantLamps variant="lit" />
        </div>

        {/* Top Navigation Header (reveals as the room lights up) */}
        <header
          ref={headerRef}
          className="opacity-0 absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 min-[375px]:px-6 sm:px-[7.3%] pt-5 sm:pt-8 md:pt-9"
        >
          <button
            type="button"
            aria-label="Open menu"
            className="group flex flex-col justify-center gap-[4px] sm:gap-[5px] py-1 cursor-pointer focus:outline-none"
          >
            <span className="block h-[2px] w-6 sm:w-7 bg-white transition-all duration-200 group-hover:w-7" />
            <span className="block h-[2px] w-4 sm:w-5 bg-white transition-all duration-200 group-hover:w-7" />
            <span className="block h-[2px] w-3 sm:w-3.5 bg-white transition-all duration-200 group-hover:w-7" />
          </button>

          <div className="absolute left-1/2 -translate-x-1/2 select-none">
            <span className="text-white font-extrabold tracking-[-0.03em] text-[1.2rem] min-[375px]:text-[1.4rem] sm:text-[1.9rem] md:text-[2.25rem] leading-none">
              Crompton
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
            <a
              href="#contact"
              aria-label="WhatsApp"
              className="hover:opacity-80 transition-opacity"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5.1A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M9.4 8.9c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.5.3-1.4.4-2.5 0-1.4-.5-3-1.8-4.1-3.3-1.1-1.5-1.3-2.7-.9-3.6Z" />
              </svg>
            </a>

            <span className="h-4 sm:h-5 w-[1px] bg-white/85" aria-hidden="true" />

            <button
              type="button"
              aria-label="Search"
              className="hover:opacity-80 transition-opacity cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
            </button>
          </div>
        </header>

        {/* Initial Dark Hero Text (Illuminate. Inspire. Elevate.) */}
        <div
          ref={darkHeroTextRef}
          className="relative z-10 w-full px-5 min-[375px]:px-7 sm:px-12 md:px-0 md:pl-[10%] lg:pl-[16.2%] pt-[34vh] sm:pt-[38vh] md:pt-[17vh] pb-12 md:pb-0"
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

        {/* Illuminated Room Text (Lorem ipsum sit amit elevate — reveals once lights turn ON) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
          <div className="w-full px-5 min-[375px]:px-7 sm:px-12 md:px-0 md:pl-[10%] lg:pl-[16.2%] pt-[34vh] sm:pt-[40vh] md:pt-[15vh] pb-24 md:pb-12">
            <div className="max-w-2xl">
              <h2
                ref={litHeadingRef}
                className="opacity-0 text-[#090909] font-bold tracking-[-0.025em] leading-[1.06] text-[2.15rem] min-[375px]:text-[2.5rem] sm:text-[3.4rem] md:text-[clamp(2.5rem,4.5vw,5.1rem)]"
              >
                <span className="block">Lorem ipsum</span>
                <span className="block">sit amit elevate</span>
              </h2>

              <p
                ref={litSubtitleRef}
                className="opacity-0 mt-5 sm:mt-7 md:mt-[clamp(1.5rem,2.2vw,2.2rem)] text-[#141414] font-normal tracking-[-0.005em] leading-[1.42] text-[0.8rem] min-[375px]:text-[0.9rem] sm:text-[1.05rem] md:text-[clamp(0.95rem,1.32vw,1.35rem)]"
              >
                Loreum ipsum sit amet
                <br />
                consecteture adipiscing elit sed diam
                <br />
                nonummy nibh
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-center Circular Play / Scroll Button */}
        <button
          ref={playBtnRef}
          type="button"
          onClick={handleScrollToStats}
          aria-label="Scroll to product stats"
          className="opacity-0 group absolute bottom-[5.5%] sm:bottom-[7.5%] md:bottom-[8.5%] left-1/2 -translate-x-1/2 z-20 w-[62px] h-[62px] sm:w-[82px] sm:h-[82px] md:w-[92px] md:h-[92px] rounded-full border-[1.5px] border-white/90 flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:bg-white/10 cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 sm:w-5 sm:h-5 text-[#133248] translate-x-[1px] -rotate-12 transition-transform duration-300 group-hover:scale-110"
            fill="currentColor"
          >
            <path d="M6.5 4.2 19.2 12 6.5 19.8 9.2 12 6.5 4.2Z" />
          </svg>
        </button>
      </section>
    </div>
  );
}
