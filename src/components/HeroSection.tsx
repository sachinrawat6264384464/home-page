"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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
  const darkRoomImgRef = useRef<SVGImageElement | null>(null);
  const coneRefs = useRef<(SVGGElement | null)[]>([]);
  const globeRef = useRef<SVGCircleElement | null>(null);
  const tvGlowRef = useRef<SVGEllipseElement | null>(null);
  const ceilingCoveRef = useRef<SVGEllipseElement | null>(null);
  const ambientFillRef = useRef<SVGRectElement | null>(null);
  const fanHubDarkRef = useRef<SVGImageElement | null>(null);
  const staticDarkFanImgRef = useRef<SVGImageElement | null>(null);
  const fanRotorGroupRef = useRef<SVGGElement | null>(null);
  const fanBladesRef = useRef<SVGGElement | null>(null);
  const fanLitBladesRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let lightProgress = 0;
    let currentAngle = -16;
    let currentSpeed = 0;
    let lastTime = 0;
    let rafId = 0;
    let isHeroVisible = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyFanDom = (rotorOpacity: number, angle: number, progress: number) => {
      if (staticDarkFanImgRef.current) {
        staticDarkFanImgRef.current.setAttribute(
          "opacity",
          (1 - rotorOpacity).toFixed(3)
        );
      }
      if (fanRotorGroupRef.current) {
        fanRotorGroupRef.current.setAttribute(
          "opacity",
          rotorOpacity.toFixed(3)
        );
      }
      if (fanBladesRef.current) {
        fanBladesRef.current.setAttribute(
          "transform",
          `rotate(${angle.toFixed(2)})`
        );
      }
      if (fanLitBladesRef.current) {
        const litOpacity = Math.min(1, Math.max(0, (progress - 0.06) * 1.45));
        fanLitBladesRef.current.setAttribute("opacity", litOpacity.toFixed(3));
      }
    };

    const tickFan = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isSpinActive = !prefersReducedMotion && lightProgress > 0.025;
      const targetSpeed = isSpinActive
        ? 160 + Math.min(1, lightProgress * 1.4) * 380
        : 0;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 6);

      if (isSpinActive) {
        currentAngle = (currentAngle + currentSpeed * dt) % 360;
      } else if (lightProgress <= 0.025 && currentSpeed < 4) {
        currentSpeed = 0;
        currentAngle = -16;
      } else {
        currentAngle = (currentAngle + currentSpeed * dt) % 360;
      }

      const rotorOpacity = prefersReducedMotion
        ? 0
        : Math.min(1, Math.max(0, (lightProgress - 0.02) / 0.08));

      applyFanDom(rotorOpacity, currentAngle, lightProgress);

      // Stop RAF loop cleanly when settled at dark or scrolled offscreen
      if (isHeroVisible && (isSpinActive || currentSpeed > 2)) {
        rafId = window.requestAnimationFrame(tickFan);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const ensureFanLoop = () => {
      if (prefersReducedMotion || rafId || !isHeroVisible) return;
      if (lightProgress > 0.025 || currentSpeed > 2) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tickFan);
      }
    };

    const wrapperNode = wrapperRef.current;
    const visibilityObserver = wrapperNode
      ? new IntersectionObserver(
          ([entry]) => {
            isHeroVisible = entry.isIntersecting;
            if (isHeroVisible) {
              ensureFanLoop();
            } else if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
              lastTime = 0;
            }
          },
          { threshold: 0.01 }
        )
      : null;

    if (wrapperNode && visibilityObserver) {
      visibilityObserver.observe(wrapperNode);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            lightProgress = self.progress;
            if (lightProgress > 0.025) {
              ensureFanLoop();
            } else if (!rafId) {
              applyFanDom(0, -16, 0);
            }
          },
        },
      });

      // Soft downward light beams pour from each fixture and merge into one another
      coneRefs.current.forEach((cone, idx) => {
        if (!cone) return;
        const src = CONE_LIGHTS[idx];
        tl.fromTo(
          cone,
          { opacity: 0, scale: 0.2, svgOrigin: `${src.cx} ${src.cy}` },
          { opacity: 1, scale: 1.9, duration: 0.72, ease: "power1.inOut" },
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
        { opacity: 1, scale: 2.2, duration: 0.65, ease: "power1.inOut" },
        0.1
      );

      tl.fromTo(
        ceilingCoveRef.current,
        { opacity: 0, scale: 0.4, svgOrigin: "526 110" },
        { opacity: 1, scale: 2.0, duration: 0.6, ease: "power1.inOut" },
        0.16
      );

      // Seamless room-wide warm ambient bounce merges all light pools together
      tl.fromTo(
        ambientFillRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.48, ease: "power1.inOut" },
        0.38
      );

      tl.to(
        [darkRoomImgRef.current, fanHubDarkRef.current],
        { opacity: 0, duration: 0.36, ease: "power1.inOut" },
        0.54
      );
    }, wrapperRef);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      visibilityObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative h-[125vh] w-full bg-black">
      <section className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Eager-preloaded initial dark frame for instant first paint */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/hero-dark.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Top-Left Brand Logo with Warm Backlight & Light Shimmer */}
        <Link
          href="/"
          aria-label="Harish Home"
          className="group absolute top-4 sm:top-6 left-4 sm:left-[4%] z-30 inline-block animate-hero-fade-up"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,230,0.28)_0%,rgba(226,118,43,0.12)_48%,transparent_76%)] blur-md transition-opacity duration-500 group-hover:opacity-100 opacity-85"
          />
          <span className="relative block overflow-hidden px-1 py-0.5 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
            <Image
              src="/harish-brand-logo.png"
              alt="Harish — Serving You With Integrity Since '89"
              width={242}
              height={68}
              priority
              className="relative w-[140px] sm:w-[180px] h-auto drop-shadow-[0_2px_10px_rgba(255,244,230,0.2)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-hero-logo-shimmer"
            />
          </span>
        </Link>

        {/* Top-Right Simple Navigation Links */}
        <nav
          aria-label="Hero navigation"
          className="absolute top-6 sm:top-8 right-5 sm:right-[4%] z-30 flex items-center gap-6 sm:gap-8 animate-hero-fade-up"
        >
          <Link
            href="/about"
            className="relative py-1 text-[13px] sm:text-sm font-medium tracking-[0.04em] text-white/90 hover:text-white transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E2762B] after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-4 py-1.5 rounded-[4px] border border-white/55 text-[13px] sm:text-sm font-medium tracking-[0.03em] text-white hover:bg-white hover:text-[#111111] hover:border-white transition-colors duration-200"
          >
            Contact Us
          </Link>
        </nav>

        {/* Unified 1024x546 Room Canvas */}
        <svg
          viewBox="0 0 1024 546"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Modern living room lighting showcase"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="soft-ambient-pool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="32%" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="fan-blade-dark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080b10" />
              <stop offset="45%" stopColor="#121720" />
              <stop offset="100%" stopColor="#070a0f" />
            </linearGradient>

            <linearGradient id="fan-blade-lit" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1c0f08" />
              <stop offset="45%" stopColor="#3f2414" />
              <stop offset="82%" stopColor="#2e1a0e" />
              <stop offset="100%" stopColor="#180d07" />
            </linearGradient>

            <mask id="hero-room-light-mask">
              <rect x="0" y="0" width="1024" height="546" fill="#000000" />

              {/* Hardware-accelerated feathered spotlight cones (zero SVG filter blur) */}
              {CONE_LIGHTS.map((src, idx) => (
                <g
                  key={`cone-${src.id}`}
                  ref={(el) => {
                    coneRefs.current[idx] = el;
                  }}
                  opacity={0}
                >
                  <ellipse
                    cx={src.cx}
                    cy={src.cy + src.dropY * 0.4}
                    rx={src.spreadX * 0.62}
                    ry={src.dropY * 0.56}
                    fill="url(#soft-ambient-pool)"
                  />
                </g>
              ))}

              {/* Ceiling cove & upper ambient glow */}
              <ellipse
                ref={ceilingCoveRef}
                cx={526}
                cy={110}
                rx={440}
                ry={175}
                fill="url(#soft-ambient-pool)"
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
                rx={185}
                ry={225}
                fill="url(#soft-ambient-pool)"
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
            href="/hero-dark-nofan.jpg"
            x="0"
            y="0"
            width="1024"
            height="546"
          />

          <image
            href="/hero-lit-nofan.jpg"
            x="0"
            y="0"
            width="1024"
            height="546"
            mask="url(#hero-room-light-mask)"
          />

          {/* Original crisp dark photograph while fan is stopped at top */}
          <image
            ref={staticDarkFanImgRef}
            href="/hero-dark.jpg"
            x="0"
            y="0"
            width="1024"
            height="546"
            opacity={1}
          />

          {/* 3D Perspective Rotating Ceiling Fan Blades (fades in smoothly when room illuminates) */}
          <g
            ref={fanRotorGroupRef}
            transform="translate(536, 79) scale(1, 0.27)"
            opacity={0}
          >
            <g ref={fanBladesRef} transform="rotate(-16)">
              {[0, 120, 240].map((deg) => (
                <path
                  key={`dark-blade-${deg}`}
                  transform={`rotate(${deg})`}
                  d="M 18 -8 L 158 -13 Q 168 -12 168 0 Q 168 12 158 13 L 18 8 Z"
                  fill="url(#fan-blade-dark)"
                />
              ))}

              <g ref={fanLitBladesRef} opacity={0}>
                {[0, 120, 240].map((deg) => (
                  <g key={`lit-blade-${deg}`} transform={`rotate(${deg})`}>
                    <path
                      d="M 18 -8 L 158 -13 Q 168 -12 168 0 Q 168 12 158 13 L 18 8 Z"
                      fill="url(#fan-blade-lit)"
                    />
                    <path
                      d="M 22 -5.5 L 156 -9.5"
                      stroke="rgba(255, 206, 160, 0.18)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>
            </g>
          </g>

          {/* Lightweight 52x96 Fan Motor, Canopy & Glowing LED Ring layered cleanly over blade roots */}
          <g>
            <image
              ref={fanHubDarkRef}
              href="/hero-fan-hub-dark.png"
              x={510}
              y={12}
              width={52}
              height={96}
            />
            <image
              href="/hero-fan-hub-lit.png"
              x={510}
              y={12}
              width={52}
              height={96}
              mask="url(#hero-room-light-mask)"
            />
          </g>
        </svg>
      </section>
    </div>
  );
}
