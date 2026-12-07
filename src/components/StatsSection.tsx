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
    const innerR = 76;
    const outerR = 96;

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

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative w-[152px] h-[152px] min-[375px]:w-[172px] min-[375px]:h-[172px] sm:w-[205px] sm:h-[205px] lg:w-[230px] lg:h-[230px] flex items-center justify-center">
        <svg
          viewBox="0 0 220 220"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {ticks.map((tick, idx) => (
            <line
              key={idx}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="rgba(255, 255, 255, 0.58)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div className="relative z-10 flex flex-col items-center justify-center text-center select-none">
          <span className="tabular-nums text-white font-bold tracking-[-0.02em] leading-none text-[2.2rem] min-[375px]:text-[2.5rem] sm:text-[3.1rem] lg:text-[3.5rem]">
            {displayValue}
          </span>
          <span className="mt-1.5 sm:mt-2 text-[0.65rem] min-[375px]:text-[0.7rem] sm:text-[0.76rem] lg:text-[0.82rem] font-semibold tracking-[0.14em] uppercase text-[#FFE6D1]">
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
