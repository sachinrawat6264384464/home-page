"use client";

import { useEffect, useMemo, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 4000, suffix: "K", label: "PRODUCTS" },
  { target: 4000, suffix: "K", label: "PRODUCTS" },
  { target: 4000, suffix: "K", label: "PRODUCTS" },
  { target: 4000, suffix: "K", label: "PRODUCTS" },
];

const TICK_COUNT = 60;

function formatCount(value: number, target: number): string {
  if (value >= target) return "4K";
  if (value < 1000) return `${Math.round(value)}`;
  return `${(value / 1000).toFixed(1)}K`;
}

function StatDial({
  item,
  index,
  active,
}: {
  item: StatItem;
  index: number;
  active: boolean;
}) {
  const [progress, setProgress] = useState(0);

  const ticks = useMemo(() => {
    const cx = 110;
    const cy = 110;
    const innerR = 73;
    const outerR = 92;

    return Array.from({ length: TICK_COUNT }, (_, i) => {
      const angle = (i / TICK_COUNT) * Math.PI * 2 - Math.PI / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x1: (cx + cos * innerR).toFixed(2),
        y1: (cy + sin * innerR).toFixed(2),
        x2: (cx + cos * outerR).toFixed(2),
        y2: (cy + sin * outerR).toFixed(2),
      };
    });
  }, []);

  useEffect(() => {
    if (!active) return;

    let frameId = 0;
    let startTime: number | null = null;
    const duration = 1700;
    const delay = index * 140;

    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased);

        if (t < 1) {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      frameId = window.requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [active, index]);

  const currentValue = progress * item.target;
  const displayValue = active ? formatCount(currentValue, item.target) : "0";
  const litTicks = Math.floor(progress * TICK_COUNT);
  const settled = progress >= 1;

  const revealFrom =
    index === 0
      ? "-translate-x-10 sm:-translate-x-12"
      : index === 3
        ? "translate-x-10 sm:translate-x-12"
        : "translate-y-10 scale-90";

  return (
    <div
      style={{ transitionDelay: `${index * 110}ms` }}
      className={`group relative flex items-center justify-center transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : `opacity-0 ${revealFrom}`
      }`}
    >
      <div className="relative w-[116px] h-[116px] min-[375px]:w-[132px] min-[375px]:h-[132px] sm:w-[152px] sm:h-[152px] lg:w-[164px] lg:h-[164px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 220 220"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {ticks.map((tick, idx) => {
            const isActiveTick = idx < litTicks;
            return (
              <line
                key={idx}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={
                  settled
                    ? "rgba(255, 255, 255, 0.55)"
                    : isActiveTick
                      ? "rgba(255, 255, 255, 0.88)"
                      : "rgba(255, 255, 255, 0.2)"
                }
                strokeWidth="1.25"
                strokeLinecap="round"
                className="transition-colors duration-300 group-hover:stroke-white/85"
              />
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col items-center justify-center text-center select-none">
          <span className="tabular-nums text-white font-bold tracking-[-0.02em] leading-none text-[1.75rem] min-[375px]:text-[2rem] sm:text-[2.35rem] lg:text-[2.65rem]">
            {displayValue}
          </span>
          <span className="mt-1 sm:mt-1.5 text-[0.5rem] min-[375px]:text-[0.54rem] sm:text-[0.62rem] lg:text-[0.66rem] font-semibold tracking-[0.12em] uppercase text-[#FFE6D1]">
            {item.label}
          </span>
        </div>
      </div>
    </div>
  );
}

export function StatsSection() {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.25,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <section
      id="stats"
      ref={ref}
      style={{ backgroundColor: "#E2762B" }}
      className="relative z-30 w-full bg-[#E2762B] py-8 sm:py-10 md:py-12 px-4 min-[375px]:px-6 sm:px-[7.3%] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center justify-items-center">
        {STATS.map((item, idx) => (
          <StatDial key={idx} item={item} index={idx} active={inView} />
        ))}
      </div>
    </section>
  );
}
