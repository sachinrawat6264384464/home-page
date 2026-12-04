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

  return (
    <div
      style={{ transitionDelay: `${index * 110}ms` }}
      className={`group relative flex items-center justify-center transition-all duration-700 ease-out ${
        active
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-10 scale-95"
      }`}
    >
      <div className="relative w-[132px] h-[132px] min-[375px]:w-[154px] min-[375px]:h-[154px] sm:w-[205px] sm:h-[205px] lg:w-[224px] lg:h-[224px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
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
                    ? "rgba(255, 255, 255, 0.5)"
                    : isActiveTick
                      ? "rgba(255, 255, 255, 0.85)"
                      : "rgba(255, 255, 255, 0.18)"
                }
                strokeWidth="1.25"
                strokeLinecap="round"
                className="transition-colors duration-300 group-hover:stroke-white/80"
              />
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col items-center justify-center text-center select-none">
          <span className="tabular-nums text-white font-bold tracking-[-0.02em] leading-none text-[1.95rem] min-[375px]:text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]">
            {displayValue}
          </span>
          <span className="mt-1 sm:mt-2 text-[0.52rem] min-[375px]:text-[0.58rem] sm:text-[0.68rem] lg:text-[0.72rem] font-semibold tracking-[0.12em] uppercase text-[#FFE6D1]">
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
      className="relative z-30 -mt-6 rounded-t-[24px] sm:rounded-t-[30px] w-full bg-[#E2762B] py-14 sm:py-22 md:py-28 px-4 min-[375px]:px-6 sm:px-[7.3%] shadow-[0_-14px_40px_rgba(0,0,0,0.14)]"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-2 lg:grid-cols-4 gap-4 min-[375px]:gap-6 sm:gap-10 lg:gap-6 items-center justify-items-center">
        {STATS.map((item, idx) => (
          <StatDial key={idx} item={item} index={idx} active={inView} />
        ))}
      </div>
    </section>
  );
}
