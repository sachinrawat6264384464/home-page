"use client";

import { useEffect, useState } from "react";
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

function formatCount(value: number, target: number): string {
  if (value >= target) return "4K";
  if (value < 1000) return `${Math.round(value)}`;
  return `${(value / 1000).toFixed(1)}K`;
}

function StatBlock({
  item,
  index,
  active,
}: {
  item: StatItem;
  index: number;
  active: boolean;
}) {
  const [progress, setProgress] = useState(0);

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
    <div className="w-full py-4 sm:py-5 flex flex-col items-center justify-center text-center select-none">
      <span className="tabular-nums text-white font-extrabold tracking-[-0.03em] leading-none text-[2.85rem] min-[375px]:text-[3.25rem] sm:text-[4rem] lg:text-[4.65rem]">
        {displayValue}
      </span>
      <span className="mt-2 sm:mt-2.5 text-[0.72rem] min-[375px]:text-[0.78rem] sm:text-[0.85rem] lg:text-[0.92rem] font-bold tracking-[0.2em] uppercase text-[#FFE6D1]">
        {item.label}
      </span>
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
      className="relative z-30 w-full bg-[#E2762B] py-10 sm:py-12 md:py-14 px-4 min-[375px]:px-6 sm:px-[7.3%] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-white/25 items-center justify-items-center">
        {STATS.map((item, idx) => (
          <StatBlock key={idx} item={item} index={idx} active={inView} />
        ))}
      </div>
    </section>
  );
}
