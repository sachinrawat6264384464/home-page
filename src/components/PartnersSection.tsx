"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "@/hooks/useInView";
import {
  AOSmithLogo,
  AquiniLogo,
  AstralPipesLogo,
  CromptonLogo,
  GrundfosLogo,
  JasperLogo,
  SystemKanThermLogo,
} from "./PartnerLogos";

interface PartnerTimelineItem {
  id: string;
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  logo: React.ReactNode;
}

const PARTNERS: PartnerTimelineItem[] = [
  {
    id: "astral",
    name: "Astral Pipes",
    description:
      "Engineered piping and underground drainage infrastructure built for leak-proof residential and commercial plumbing systems.",
    imageSrc: "/astral pipes.png",
    imageAlt: "Astral Pipes architectural plumbing showcase",
    logo: <AstralPipesLogo />,
  },
  {
    id: "jasper",
    name: "Jasper",
    description:
      "End-to-end overhead water storage, drainage chambers, and rainwater harvesting solutions built for generations.",
    imageSrc: "/jasper.png",
    imageAlt: "Jasper architectural water systems showcase",
    logo: <JasperLogo />,
  },
  {
    id: "aosmith",
    name: "AO Smith",
    description:
      "Energy-efficient water heaters, heat pumps, and advanced water purification systems crafted for modern homes.",
    imageSrc: "/ao smith.png",
    imageAlt: "AO Smith water heating and purification showcase",
    logo: <AOSmithLogo />,
  },
  {
    id: "grundfos",
    name: "Grundfos",
    description:
      "Intelligent pressure-boosting and circulation pump systems delivering steady, quiet water flow across every floor.",
    imageSrc: "/cruntfors.png",
    imageAlt: "Grundfos pump systems architectural showcase",
    logo: <GrundfosLogo />,
  },
  {
    id: "kantherm",
    name: "System KAN-therm",
    description:
      "Precision European multi-layer piping, radiant floor heating, and smart manifold distribution technology.",
    imageSrc: "/system can therm.png",
    imageAlt: "System KAN-therm radiant and piping showcase",
    logo: <SystemKanThermLogo />,
  },
  {
    id: "aquini",
    name: "Aquini",
    description:
      "European-inspired sanitaryware, thermostatic rain showers, and architectural bath fittings with refined finishes.",
    imageSrc: "/auini.png",
    imageAlt: "Aquini European Excellence bathware showcase",
    logo: <AquiniLogo />,
  },
  {
    id: "crompton",
    name: "Crompton",
    description:
      "Smart BLDC ceiling fans, warm architectural lighting, and dependable electrical solutions that elevate everyday spaces.",
    imageSrc: "/cropton.png",
    imageAlt: "Crompton lighting and home appliances showcase",
    logo: <CromptonLogo />,
  },
];

function TimelineRow({
  partner,
  index,
}: {
  partner: PartnerTimelineItem;
  index: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.18,
    rootMargin: "0px 0px -50px 0px",
  });

  // Even index (0, 2, 4, 6): Text/Logo on LEFT, Image on RIGHT
  // Odd index (1, 3, 5): Image on LEFT, Text/Logo on RIGHT
  const isTextLeft = index % 2 === 0;

  const textBlock = (
    <div
      className={`flex flex-col items-start text-left justify-center ${
        isTextLeft ? "md:pr-10 lg:pr-14" : "md:pl-10 lg:pl-14"
      }`}
    >
      <div className="mb-3 sm:mb-4 max-w-[190px] sm:max-w-[215px]">
        {partner.logo}
      </div>
      <h3 className="text-[#0D3E62] font-bold tracking-[-0.02em] text-[1.4rem] sm:text-[1.7rem] lg:text-[1.95rem] leading-tight">
        {partner.name}
      </h3>
      <p className="mt-2.5 max-w-md text-[#3B4A58] font-normal leading-relaxed text-[0.9rem] sm:text-[0.98rem] lg:text-[1.02rem]">
        {partner.description}
      </p>
    </div>
  );

  const imageBlock = (
    <div
      className={`flex items-center ${
        isTextLeft
          ? "md:justify-start md:pl-8 lg:pl-12"
          : "md:justify-end md:pr-8 lg:pr-12"
      }`}
    >
      <div className="group relative w-full max-w-[440px] h-[220px] min-[375px]:h-[250px] sm:h-[285px] lg:h-[310px] rounded-2xl bg-white border border-[#0D3E62]/15 shadow-[0_14px_34px_rgba(13,62,98,0.08)] p-4 sm:p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(13,62,98,0.14)]">
        <div className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
          <Image
            src={partner.imageSrc}
            alt={partner.imageAlt}
            fill
            sizes="(max-width: 768px) 88vw, 42vw"
            className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-0 pl-10 sm:pl-12 md:pl-0"
    >
      {/* Mobile Left Timeline Dot */}
      <span
        aria-hidden="true"
        className={`md:hidden absolute left-[11px] sm:left-[19px] top-6 w-3.5 h-3.5 rounded-full bg-[#0D3E62] ring-4 ring-[#FFF2E2] transition-transform duration-500 ${
          inView ? "scale-100" : "scale-0"
        }`}
      />

      {/* Desktop Center Timeline Dot */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-[#0D3E62] ring-[5px] ring-[#FFF2E2] transition-transform duration-500 ${
          inView ? "scale-100" : "scale-0"
        }`}
      />

      {/* Left Column */}
      <div
        className={`transition-all duration-700 ease-out ${
          inView
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0 md:-translate-x-8 translate-y-6 md:translate-y-0"
        } ${isTextLeft ? "order-1" : "order-2 md:order-1"}`}
      >
        {isTextLeft ? textBlock : imageBlock}
      </div>

      {/* Right Column */}
      <div
        className={`transition-all duration-700 delay-150 ease-out ${
          inView
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0 md:translate-x-8 translate-y-6 md:translate-y-0"
        } ${isTextLeft ? "order-2" : "order-1 md:order-2"}`}
      >
        {isTextLeft ? imageBlock : textBlock}
      </div>
    </div>
  );
}

export function PartnersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FFF2E2] py-16 sm:py-24 md:py-28 px-4 min-[375px]:px-6 sm:px-[7.3%] overflow-x-clip"
    >
      <div className="relative mx-auto max-w-[1200px]">
        {/* Mobile Left Vertical Timeline Track */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-[17px] sm:left-[25px] top-4 bottom-4 w-[2px] bg-[#0D3E62]/20"
        />

        {/* Desktop Center Vertical Timeline Track (base + animated progress fill) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#0D3E62]/20"
        >
          <div
            ref={progressLineRef}
            className="w-full h-full bg-[#0D3E62] origin-top"
            style={{ transform: "scaleY(0)" }}
          />
        </div>

        {/* Alternating Timeline Rows */}
        <div className="relative flex flex-col gap-14 sm:gap-20 md:gap-24">
          {PARTNERS.map((partner, index) => (
            <TimelineRow key={partner.id} partner={partner} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
