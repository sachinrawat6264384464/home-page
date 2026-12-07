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
    let lastTime = performance.now();
    let rafId = 0;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tickFan = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Keep crisp static photo blades at scroll=0; spin smoothly as lights turn on
      const isSpinActive = !prefersReducedMotion && lightProgress > 0.025;
      const targetSpeed = isSpinActive
        ? 150 + Math.min(1, lightProgress * 1.4) * 390
        : 0;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 5.5);

      if (isSpinActive) {
        currentAngle = (currentAngle + currentSpeed * dt) % 360;
      } else if (lightProgress <= 0.025 && currentSpeed < 5) {
        currentAngle = -16;
      } else {
        currentAngle = (currentAngle + currentSpeed * dt) % 360;
      }

      const rotorOpacity = prefersReducedMotion
        ? 0
        : Math.min(1, Math.max(0, (lightProgress - 0.02) / 0.08));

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
          `rotate(${currentAngle.toFixed(2)})`
        );
      }
      if (fanLitBladesRef.current) {
        const litOpacity = Math.min(1, Math.max(0, (lightProgress - 0.06) * 1.45));
        fanLitBladesRef.current.setAttribute("opacity", litOpacity.toFixed(3));
      }

      rafId = window.requestAnimationFrame(tickFan);
    };

    rafId = window.requestAnimationFrame(tickFan);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          onUpdate: (self) => {
            lightProgress = self.progress;
          },
        },
      });

      // Ultra-soft downward light beams pour from each fixture and merge into one another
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
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative h-[145vh] w-full bg-black">
      <section className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Top-Left Brand Logo */}
        <Link
          href="/"
          aria-label="Harish Home"
          className="absolute top-4 sm:top-6 left-4 sm:left-[4%] z-30 inline-block"
        >
          <Image
            src="/harish-footer-logo.png"
            alt="Harish — Serving You With Integrity Since '89"
            width={236}
            height={65}
            priority
            className="w-[135px] sm:w-[175px] h-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
          />
        </Link>

        {/* Top-Right Navigation Buttons */}
        <nav
          aria-label="Hero navigation"
          className="absolute top-5 sm:top-7 right-4 sm:right-[4%] z-30 flex items-center gap-2.5 sm:gap-3"
        >
          <Link
            href="/about"
            className="rounded-full bg-black/40 hover:bg-white/20 backdrop-blur-md border border-white/25 px-4 sm:px-5 py-2 text-[0.8rem] sm:text-sm font-medium tracking-wide text-white transition-all duration-300"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-[#E2762B] hover:bg-[#cc6420] px-4 sm:px-5 py-2 text-[0.8rem] sm:text-sm font-semibold tracking-wide text-white shadow-[0_6px_20px_rgba(226,118,43,0.35)] transition-all duration-300"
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

            <clipPath id="fan-hub-clip">
              <path d="M 521 14 H 551 L 546 41 H 541 V 70 Q 559 76 559 90 A 23 16 0 0 1 513 90 Q 513 76 531 70 V 41 H 526 Z" />
            </clipPath>

            <mask id="hero-room-light-mask">
              <rect x="0" y="0" width="1024" height="546" fill="#000000" />

              {/* Softly feathered downward light cones */}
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

          {/* Original Fan Motor, Canopy & Glowing LED Ring layered cleanly over blade roots */}
          <g clipPath="url(#fan-hub-clip)">
            <image
              ref={fanHubDarkRef}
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
          </g>
        </svg>
      </section>
    </div>
  );
}
