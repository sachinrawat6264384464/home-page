"use client";

import { useEffect, useMemo, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface TypewriterParagraphsProps {
  paragraphs: string[];
  /** Optional external trigger (when omitted, component observes its own viewport entry). */
  active?: boolean;
  /** Delay in ms before typing starts once active. */
  startDelay?: number;
  /** Target total typing duration in ms across all paragraphs. */
  totalDurationMs?: number;
  className?: string;
}

/**
 * Progressively writes out one or more paragraphs character-by-character
 * when scrolled into view, reserving exact final layout height to prevent shifts.
 */
export function TypewriterParagraphs({
  paragraphs,
  active,
  startDelay = 200,
  totalDurationMs = 3000,
  className = "space-y-3",
}: TypewriterParagraphsProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: "0px 0px -30px 0px",
  });

  const isTriggered = active !== undefined ? active : inView;

  const { totalChars, ranges } = useMemo(() => {
    const computedRanges = paragraphs.reduce<Array<{ start: number; end: number }>>(
      (acc, text) => {
        const start = acc.length > 0 ? acc[acc.length - 1].end : 0;
        acc.push({ start, end: start + text.length });
        return acc;
      },
      []
    );
    const total =
      computedRanges.length > 0
        ? computedRanges[computedRanges.length - 1].end
        : 0;
    return { totalChars: total, ranges: computedRanges };
  }, [paragraphs]);

  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (!isTriggered || totalChars === 0) return;

    let frameId = 0;
    let startTime: number | null = null;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timeoutId = window.setTimeout(() => {
      if (reducedMotion) {
        setTypedChars(totalChars);
        return;
      }

      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / totalDurationMs, 1);
        const nextChars = Math.floor(progress * totalChars);
        setTypedChars(nextChars);

        if (progress < 1) {
          frameId = window.requestAnimationFrame(tick);
        } else {
          setTypedChars(totalChars);
        }
      };

      frameId = window.requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [isTriggered, totalChars, startDelay, totalDurationMs]);

  const isWriting = isTriggered && typedChars > 0 && typedChars < totalChars;

  return (
    <div ref={ref} className={className}>
      {/* Screen-reader friendly full copy */}
      <div className="sr-only">
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>

      {paragraphs.map((text, idx) => {
        const range = ranges[idx];
        const visibleLength = Math.max(
          0,
          Math.min(text.length, typedChars - range.start)
        );
        const visibleText = text.slice(0, visibleLength);
        const isCurrentParagraph =
          isWriting &&
          typedChars >= range.start &&
          (typedChars < range.end || idx === paragraphs.length - 1);

        return (
          <div key={idx} className="relative" aria-hidden="true">
            {/* Invisible full paragraph preserves exact height from initial render */}
            <p className="invisible select-none">{text}</p>

            {/* Live typed overlay */}
            <p className="absolute inset-0 m-0">
              {visibleText}
              {isCurrentParagraph && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1em] align-[-0.12em] ml-[1px] bg-[#E2762B] animate-pulse"
                />
              )}
            </p>
          </div>
        );
      })}
    </div>
  );
}
