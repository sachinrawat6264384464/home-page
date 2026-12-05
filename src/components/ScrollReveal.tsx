"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

export type RevealDirection = "left" | "right" | "center";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
}

const HIDDEN_STATE_CLASSES: Record<RevealDirection, string> = {
  left: "opacity-0 -translate-x-10 sm:-translate-x-12",
  right: "opacity-0 translate-x-10 sm:translate-x-12",
  center: "opacity-0 translate-y-8 scale-[0.97]",
};

const VISIBLE_STATE_CLASSES = "opacity-100 translate-x-0 translate-y-0 scale-100";

/**
 * Reveals its children with a directional scroll-triggered transition
 * (entering from the left, center/up, or right into its resting place).
 */
export function ScrollReveal({
  children,
  direction = "center",
  delay = 0,
  className = "",
  threshold = 0.12,
  rootMargin = "0px 0px -30px 0px",
}: ScrollRevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold,
    rootMargin,
    once: true,
  });

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        inView ? VISIBLE_STATE_CLASSES : HIDDEN_STATE_CLASSES[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
