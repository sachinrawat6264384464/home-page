"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ConeLightSource {
  id: string;
  cx: number;
  cy: number;
  spreadX: number;
  dropY: number;
  delayOffset: number;
}

// Exact pixel-measured coordinates on the 1024x546 living room photo
const CONE_LIGHTS: ConeLightSource[] = [
  // Ceiling fan LED ring
  { id: "fan", cx: 526, cy: 105, spreadX: 420, dropY: 460, delayOffset: 0 },
  // 3 Track spotlights (soft downward beams merging seamlessly)
  { id: "track1", cx: 400, cy: 187, spreadX: 250, dropY: 390, delayOffset: 0.02 },
  { id: "track2", cx: 475, cy: 186, spreadX: 250, dropY: 390, delayOffset: 0.03 },
  { id: "track3", cx: 556, cy: 187, spreadX: 250, dropY: 390, delayOffset: 0.04 },
  // 3 Cylinder pendant lights (downward beams from bottom rims at y=265)
  { id: "pend1", cx: 621, cy: 265, spreadX: 220, dropY: 330, delayOffset: 0.03 },
  { id: "pend2", cx: 657, cy: 265, spreadX: 220, dropY: 330, delayOffset: 0.04 },
  { id: "pend3", cx: 693, cy: 265, spreadX: 220, dropY: 330, delayOffset: 0.05 },
  // Ceiling recessed downlights & kitchen shelf cove
  { id: "spotL", cx: 145, cy: 24, spreadX: 290, dropY: 460, delayOffset: 0.04 },
  { id: "spotML", cx: 253, cy: 101, spreadX: 270, dropY: 440, delayOffset: 0.05 },
  { id: "spotMR", cx: 813, cy: 101, spreadX: 270, dropY: 440, delayOffset: 0.05 },
  { id: "spotR", cx: 914, cy: 24, spreadX: 290, dropY: 460, delayOffset: 0.06 },
  { id: "shelf", cx: 911, cy: 237, spreadX: 260, dropY: 340, delayOffset: 0.06 },
];

export function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const darkHeroTextRef = useRef<HTMLDivElement | null>(null);
  const darkRoomImgRef = useRef<SVGImageElement | null>(null);
  const coneRefs = useRef<(SVGGElement | null)[]>([]);
  const globeRef = useRef<SVGCircleElement | null>(null);
  const tvGlowRef = useRef<SVGEllipseElement | null>(null);
  const ceilingCoveRef = useRef<SVGEllipseElement | null>(null);
  const ambientFillRef = useRef<SVGRectElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const litHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const litSubtitleRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.45,
        },
      });

      // Stage 1: Initial Hero dark-mode text fades out smoothly
      tl.fromTo(
        darkHeroTextRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -18, duration: 0.25, ease: "power2.inOut" },
        0.04
      );

      // Stage 2: Ultra-soft downward light beams pour from each fixture and merge into one another
      coneRefs.current.forEach((cone, idx) => {
        if (!cone) return;
        const src = CONE_LIGHTS[idx];
        tl.fromTo(
          cone,
          { opacity: 0, scale: 0.14, svgOrigin: `${src.cx} ${src.cy}` },
          { opacity: 1, scale: 2.15, duration: 0.72, ease: "power1.inOut" },
          0.05 + src.delayOffset
        );
      });

      // Globe floor lamp, TV wall cove, & upper ceiling cove bounce glow
      tl.fromTo(
        globeRef.current,
        { attr: { r: 20 }, opacity: 0 },
        { attr: { r: 340 }, opacity: 1, duration: 0.65, ease: "power1.inOut" },
        0.08
      );

      tl.fromTo(
        tvGlowRef.current,
        { opacity: 0, scale: 0.35, svgOrigin: "180 280" },
        { opacity: 1, scale: 2.4, duration: 0.65, ease: "power1.inOut" },
        0.1
      );

      tl.fromTo(
        ceilingCoveRef.current,
        { opacity: 0, scale: 0.4, svgOrigin: "526 110" },
        { opacity: 1, scale: 2.2, duration: 0.6, ease: "power1.inOut" },
        0.16
      );

      // Stage 2B: Seamless room-wide warm ambient bounce merges all light pools together
      tl.fromTo(
        ambientFillRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.48, ease: "power1.inOut" },
        0.38
      );

      tl.to(
        darkRoomImgRef.current,
        { opacity: 0, duration: 0.36, ease: "power1.inOut" },
        0.54
      );

      // Stage 3: Crompton top bar and lit copy reveal cleanly as room fills with light
      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
        0.38
      );

      tl.fromTo(
        litHeadingRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
        0.44
      );

      tl.fromTo(
        litSubtitleRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
        0.5
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative h-[235vh] w-full bg-black">
      <section className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-black">
        {/* Unified 1024x546 Room Canvas */}
        <svg
          viewBox="0 0 1024 546"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="cone-vertical-fade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="80%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="soft-ambient-pool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="35%" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="70%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            <filter id="cone-beam-blur" x="-80%" y="-60%" width="260%" height="240%">
              <feGaussianBlur stdDeviation="38" />
            </filter>

            <filter id="cove-soft-blur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="46" />
            </filter>

            <mask id="hero-room-light-mask">
              <rect x="0" y="0" width="1024" height="546" fill="#000000" />

              {/* Softly feathered downward light cones (no sharp emitter dots) */}
              {CONE_LIGHTS.map((src, idx) => {
                const halfSpread = src.spreadX;
                const bottomY = src.cy + src.dropY;
                const apexHalf = 18;
                return (
                  <g
                    key={`cone-${src.id}`}
                    ref={(el) => {
                      coneRefs.current[idx] = el;
                    }}
                    opacity={0}
                  >
                    <path
                      d={`M ${src.cx - apexHalf} ${src.cy - 6} L ${src.cx + apexHalf} ${src.cy - 6} L ${src.cx + halfSpread} ${bottomY} Q ${src.cx} ${bottomY + 55} ${src.cx - halfSpread} ${bottomY} Z`}
                      fill="url(#cone-vertical-fade)"
                      filter="url(#cone-beam-blur)"
                    />
                  </g>
                );
              })}

              {/* Ceiling cove & upper ambient glow so ceiling blends naturally */}
              <ellipse
                ref={ceilingCoveRef}
                cx={526}
                cy={110}
                rx={380}
                ry={125}
                fill="url(#soft-ambient-pool)"
                filter="url(#cove-soft-blur)"
                opacity={0}
              />

              {/* Globe floor lamp spherical light */}
              <circle
                ref={globeRef}
                cx={339}
                cy={327}
                r="20"
                fill="url(#soft-ambient-pool)"
                opacity={0}
              />

              {/* TV & left slatted wall cove glow */}
              <ellipse
                ref={tvGlowRef}
                cx={180}
                cy={280}
                rx={135}
                ry={175}
                fill="url(#soft-ambient-pool)"
                filter="url(#cove-soft-blur)"
                opacity={0}
              />

              {/* Seamless room-wide ambient bounce fill */}
              <rect
                ref={ambientFillRef}
                x="0"
                y="0"
                width="1024"
                height="546"
                fill="#ffffff"
                opacity={0}
              />
            </mask>
          </defs>

          <image
            ref={darkRoomImgRef}
            href="/hero-dark.jpg"
            x="0"
            y="0"
            width="1024"
            height="546"
          />

          <image
            href="/hero-lit.jpg"
            x="0"
            y="0"
            width="1024"
            height="546"
            mask="url(#hero-room-light-mask)"
          />
        </svg>

        {/* Subtle Left Readability Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
        />

        {/* Top Navigation Header (reveals as the room lights up) */}
        <header
          ref={headerRef}
          className="opacity-0 absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 min-[375px]:px-6 sm:px-[7.3%] pt-5 sm:pt-8 md:pt-9 pb-8 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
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
            <span className="text-white font-extrabold tracking-[-0.03em] text-[1.2rem] min-[375px]:text-[1.4rem] sm:text-[1.9rem] md:text-[2.25rem] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              Crompton
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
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
          className="relative z-10 w-full px-5 min-[375px]:px-7 sm:px-12 md:px-0 md:pl-[10%] lg:pl-[14%] pt-20 sm:pt-12 md:pt-[10vh] pb-12 md:pb-0"
        >
          <div className="max-w-2xl">
            <h1 className="animate-hero-fade-up hero-glow text-white font-bold tracking-[-0.025em] leading-[1.06] text-[2.3rem] min-[375px]:text-[2.65rem] sm:text-[3.75rem] md:text-[clamp(3.2rem,5.6vw,6rem)]">
              <span className="block">Illuminate.</span>
              <span className="block">Inspire.</span>
              <span className="block">Elevate.</span>
            </h1>

            <p
              className="animate-hero-fade-up mt-5 sm:mt-7 md:mt-[clamp(1.6rem,2.4vw,2.35rem)] text-[#F2F2F2] font-normal tracking-[-0.005em] leading-[1.42] text-[0.8rem] min-[375px]:text-[0.9rem] sm:text-[1.05rem] md:text-[clamp(0.95rem,1.32vw,1.35rem)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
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

        {/* Illuminated Room Text (reveals smoothly once lights turn ON) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
          <div className="w-full px-5 min-[375px]:px-7 sm:px-12 md:px-0 md:pl-[10%] lg:pl-[14%] pt-20 sm:pt-12 md:pt-[10vh] pb-20 md:pb-12">
            <div className="max-w-2xl">
              <h2
                ref={litHeadingRef}
                className="opacity-0 text-white font-bold tracking-[-0.025em] leading-[1.06] text-[2.15rem] min-[375px]:text-[2.5rem] sm:text-[3.4rem] md:text-[clamp(2.5rem,4.5vw,5rem)] drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]"
              >
                <span className="block">Lorem ipsum</span>
                <span className="block">sit amit elevate</span>
              </h2>

              <p
                ref={litSubtitleRef}
                className="opacity-0 mt-5 sm:mt-7 md:mt-[clamp(1.5rem,2.2vw,2.2rem)] text-white/95 font-normal tracking-[-0.005em] leading-[1.42] text-[0.8rem] min-[375px]:text-[0.9rem] sm:text-[1.05rem] md:text-[clamp(0.95rem,1.32vw,1.35rem)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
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
      </section>
    </div>
  );
}
