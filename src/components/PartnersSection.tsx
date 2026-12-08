"use client";

import Link from "next/link";
import { BRANDS } from "@/data/brands";
import { useInView } from "@/hooks/useInView";
import { BrandLogo } from "./BrandLogo";
import { ScrollReveal } from "./ScrollReveal";

export function PartnersSection() {
  const { ref: headingRef, inView: headingInView } = useInView<HTMLDivElement>({
    threshold: 0.2,
    rootMargin: "0px 0px -30px 0px",
  });

  return (
    <section className="relative w-full bg-[#FFF2E2] py-14 sm:py-20 md:py-24 px-4 min-[375px]:px-6 sm:px-[7.3%] overflow-x-clip">
      {/* Section Headline */}
      <div
        ref={headingRef}
        className={`mx-auto max-w-[1200px] text-center mb-12 sm:mb-14 md:mb-16 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headingInView
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-7 scale-[0.97]"
        }`}
      >
        <h2 className="font-extrabold uppercase tracking-[0.05em] sm:tracking-[0.06em] leading-[1.25] text-[1.2rem] min-[375px]:text-[1.35rem] sm:text-[1.8rem] md:text-[clamp(1.65rem,2.5vw,2.55rem)]">
          <span className="block text-[#0D3E62]">
            THE ESSENCE OF THE WORLD&apos;S FINEST,
          </span>
          <span className="block text-[#E2762B] mt-1">BROUGHT HOME</span>
        </h2>
      </div>

      {/* Clickable Brand Logo Boxes Grid */}
      <div className="mx-auto max-w-[1240px] flex flex-wrap justify-center gap-5 sm:gap-6 lg:gap-7">
        {BRANDS.map((brand, idx) => {
          const direction =
            idx === 0 || idx === 4
              ? "left"
              : idx === 3 || idx === 6
                ? "right"
                : "center";

          return (
            <ScrollReveal
              key={brand.slug}
              direction={direction}
              delay={idx * 75}
              className="w-full min-[460px]:w-[calc(50%-12px)] lg:w-[calc(25%-21px)] flex"
            >
              <Link
                href={`/brands/${brand.slug}`}
                className="group relative w-full min-h-[156px] sm:min-h-[172px] rounded-2xl bg-white border border-[#0D3E62]/10 hover:border-[#E2762B]/65 p-6 sm:p-7 shadow-[0_10px_28px_rgba(13,62,98,0.06)] hover:shadow-[0_18px_40px_rgba(226,118,43,0.16)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center justify-center text-center"
              >
                <div className="w-full h-[84px] sm:h-[96px] flex items-center justify-center [&>svg]:max-h-[72px] [&>svg]:w-auto [&>svg]:max-w-[90%] transition-transform duration-300 group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5">
                  <BrandLogo slug={brand.slug} />
                </div>

                <span className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#E2762B] opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                  <span>Explore More</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
