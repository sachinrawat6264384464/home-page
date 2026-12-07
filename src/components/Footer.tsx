"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "@/hooks/useInView";

export function Footer() {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -20px 0px",
  });

  return (
    <footer
      ref={ref}
      style={{ backgroundColor: "#E2762B" }}
      className="cv-auto w-full bg-[#E2762B] text-white px-5 sm:px-[7.3%] pt-12 pb-8 sm:pt-14 sm:pb-9 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left: Logo + Brand Tagline — enters from left */}
          <div
            className={`md:col-span-5 flex flex-col items-start text-left transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10 sm:-translate-x-12"
            }`}
          >
            <Link href="/" aria-label="Harish Home" className="inline-block">
              <Image
                src="/harish-footer-logo.png"
                alt="Harish — Serving You With Integrity Since '89"
                width={236}
                height={65}
                className="w-[210px] sm:w-[236px] h-auto"
              />
            </Link>

            <h2 className="mt-5 max-w-md text-white font-semibold uppercase tracking-[0.14em] text-sm sm:text-[15px] leading-[1.75]">
              TRANSFORMING HOMES WITH INTEGRITY &amp; INNOVATION SINCE &rsquo;89.
            </h2>
          </div>

          {/* Middle: Quick Links — enters from center */}
          <div
            style={{ transitionDelay: "100ms" }}
            className={`md:col-span-3 flex flex-col items-start text-left transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              inView
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-[0.97]"
            }`}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/80 mb-4">
              Quick Links
            </h3>
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-2.5 text-sm sm:text-[15px] font-medium text-white"
            >
              <Link
                href="/"
                className="hover:underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="hover:underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="hover:underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Right: Contact Details — enters from right */}
          <div
            style={{ transitionDelay: "180ms" }}
            className={`md:col-span-4 flex flex-col items-start text-left transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10 sm:translate-x-12"
            }`}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/80 mb-4">
              Get in Touch
            </h3>
            <div className="flex flex-col items-start gap-3 text-sm sm:text-[15px] font-medium text-white">
              <a
                href="tel:+919755555567"
                className="hover:underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                Call Us: +91-97555 55567
              </a>
              <a
                href="mailto:harish_saniations@yahoo.co.in"
                className="break-all hover:underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                harish_saniations@yahoo.co.in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div
          style={{ transitionDelay: "220ms" }}
          className={`mt-10 pt-5 border-t border-white/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-white/85 transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p>Harish Sanitation Group</p>
          <p>Serving You With Integrity Since &rsquo;89</p>
        </div>
      </div>
    </footer>
  );
}
