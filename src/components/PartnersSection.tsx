"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "@/hooks/useInView";
import { TypewriterParagraphs } from "./TypewriterParagraphs";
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
  paragraphs: string[];
  imageSrc: string;
  hoverImageSrc?: string;
  defaultBg?: string;
  hoverBg?: string;
  defaultPaddingClass?: string;
  fullBleed?: boolean;
  imageAlt: string;
  logo: React.ReactNode;
}

const PARTNERS: PartnerTimelineItem[] = [
  {
    id: "astral",
    name: "ASTRAL PIPES",
    paragraphs: [
      "Astral Pipes is a leading Indian manufacturer of plumbing and drainage solutions, specializing in high-quality plastic pipes and fittings since 1996. The company offers a diverse range of durable products, including PVC, CPVC, and SWR pipes for water supply and drainage applications.",
      "Committed to quality and innovation, Astral utilizes advanced manufacturing techniques and eco-friendly materials. With a strong presence in India and exports to over 80 countries, Astral Pipes is recognized as a trusted name in the plumbing industry.",
    ],
    imageSrc: "/astral-bw.jpg",
    hoverImageSrc: "/astral-color.jpg",
    defaultBg: "#383838",
    hoverBg: "#7E2F34",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "Astral Pipes architectural plumbing and drainage showcase",
    logo: <AstralPipesLogo />,
  },
  {
    id: "jasper",
    name: "JASPER",
    paragraphs: [
      "Founded in 2017, Jasper swiftly emerged as a leader in Central India, renowned for its high-quality manhole covers. Now expanding into tile adhesives, water filtration, and electric water geysers, the brand remains committed to innovation, durability, and customer satisfaction.",
      "With integrity and trust at its core, Jasper is shaping infrastructure solutions while building lasting relationships across key regions. Its relentless focus on quality and excellence drives continuous growth and diversification.",
    ],
    imageSrc: "/jasper-bw.jpg",
    hoverImageSrc: "/jasper-color.jpg",
    defaultBg: "#282828",
    hoverBg: "#D37A42",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "Jasper architectural water systems showcase",
    logo: <JasperLogo />,
  },
  {
    id: "aosmith",
    name: "A. O. SMITH",
    paragraphs: [
      "A. O. Smith India, a subsidiary of A. O. Smith Corporation, has established a strong reputation since 1995 for high-quality water heaters and purifiers tailored for Indian consumers. Utilizing advanced technology, the company offers energy-efficient electric and gas water heaters, along with water purifiers for safe drinking water.",
      "Committed to sustainability and customer satisfaction, A. O. Smith emphasizes research and development. With a modern manufacturing facility in Pune and a wide distribution network, its innovative solutions are accessible nationwide.",
    ],
    imageSrc: "/aosmith-bw.jpg",
    hoverImageSrc: "/aosmith-color.jpg",
    defaultBg: "#282828",
    hoverBg: "#6B282F",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "AO Smith water heating and purification showcase",
    logo: <AOSmithLogo />,
  },
  {
    id: "grundfos",
    name: "GRUNDFOS",
    paragraphs: [
      "Grundfos is a global leader in advanced pump solutions and water technology, offering reliable and energy-efficient systems for residential, commercial and industrial applications. Its solutions support everything from everyday water supply and pressure boosting to wastewater management and water treatment.",
      "With a strong focus on innovation, intelligent controls and long-term performance, Grundfos helps improve water movement and management across modern buildings and infrastructure. Through its range of pumping solutions, the brand brings efficiency, reliability and smarter water management to every project.",
    ],
    imageSrc: "/grundfos-bw.png",
    hoverImageSrc: "/grundfos-color.jpg",
    defaultBg: "#232323",
    hoverBg: "#C20000",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "Grundfos pump systems architectural showcase",
    logo: <GrundfosLogo />,
  },
  {
    id: "kantherm",
    name: "KAN-THERM",
    paragraphs: [
      "KAN-therm is an international provider of advanced piping and installation systems, offering reliable solutions for water supply, heating, cooling and fire protection. Its product range combines modern materials, precision engineering and efficient installation technologies for residential, commercial and industrial projects.",
      "From press-fit piping systems and stainless steel manifolds to underfloor heating and intelligent temperature controls, KAN-therm delivers solutions designed for durability, safety and long-term performance. Its integrated systems help create efficient, comfortable and dependable building environments.",
    ],
    imageSrc: "/kantherm-bw.png",
    hoverImageSrc: "/kantherm-color.jpg",
    defaultBg: "#222222",
    hoverBg: "#5D242B",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "System KAN-therm radiant and piping showcase",
    logo: <SystemKanThermLogo />,
  },
  {
    id: "aquini",
    name: "AQUINI",
    paragraphs: [
      "Founded in 1989, Aqua Plumbings specializes in high-quality faucets, showers, and bathroom accessories, emphasizing design and customer service. Their luxury range, Aquini, merges art and elegance, offering a diverse selection of products designed in Italy that reflect international quality standards.",
      "With styles from classic to modern, Aquini captures the latest trends while ensuring innovation and durability, making it a preferred choice for discerning buyers seeking a sophisticated bathroom experience.",
    ],
    imageSrc: "/aquini-bw.jpg",
    hoverImageSrc: "/aquini-color.jpg",
    defaultBg: "#252525",
    hoverBg: "#8E432C",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
    imageAlt: "Aquini European Excellence bathware showcase",
    logo: <AquiniLogo />,
  },
  {
    id: "crompton",
    name: "CROMPTON",
    paragraphs: [
      "Crompton Greaves Consumer Electricals Limited, commonly known as Crompton, is a leading Indian company specializing in consumer electrical products since 1937. It offers a wide range of items, including fans, lighting solutions, pumps, and small appliances, with a strong focus on quality, innovation, and customer satisfaction.",
      "Crompton emphasizes research and development to create energy-efficient products and reduce environmental impact. Its robust distribution network serves millions of customers across India, solidifying its reputation as a trusted brand in the consumer electricals sector.",
    ],
    imageSrc: "/crompton-bw.jpg",
    hoverImageSrc: "/crompton-color.jpg",
    defaultBg: "#242424",
    hoverBg: "#843437",
    defaultPaddingClass: "p-4 sm:p-6",
    fullBleed: true,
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
  const [isActive, setIsActive] = useState(false);

  const isTextLeft = index % 2 === 0;
  const hasSwap = Boolean(partner.hoverImageSrc);

  const textBlock = (
    <div
      className={`flex flex-col items-start text-left justify-center w-full ${
        isTextLeft ? "md:pr-10 lg:pr-14" : "md:pl-10 lg:pl-14"
      }`}
    >
      <div className="w-full max-w-[500px]">
        <div className="mb-4 max-w-[205px] sm:max-w-[230px]">
          {partner.logo}
        </div>
        <div className="space-y-3 text-[#3B4A58] font-normal leading-[1.65] text-[0.88rem] sm:text-[0.94rem] lg:text-[0.98rem]">
          <TypewriterParagraphs
            paragraphs={partner.paragraphs}
            active={inView}
            startDelay={320}
            totalDurationMs={3000}
            className="space-y-3"
          />
        </div>
      </div>
    </div>
  );

  const imageBlock = (
    <div
      className={`flex items-center w-full ${
        isTextLeft
          ? "md:justify-start md:pl-10 lg:pl-14"
          : "md:justify-start md:pr-10 lg:pr-14"
      }`}
    >
      <div
        onClick={hasSwap ? () => setIsActive((prev) => !prev) : undefined}
        style={
          partner.defaultBg ? { backgroundColor: partner.defaultBg } : undefined
        }
        className={`group relative w-full max-w-[500px] ${
          partner.fullBleed
            ? "aspect-[11/10] p-0"
            : "h-[220px] min-[375px]:h-[250px] sm:h-[285px] lg:h-[310px] bg-white p-4 sm:p-6"
        } rounded-2xl border border-[#0D3E62]/15 shadow-[0_14px_34px_rgba(13,62,98,0.08)] overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(13,62,98,0.16)] ${
          hasSwap ? "cursor-pointer" : ""
        }`}
      >
        {/* Default Image (B&W for swap cards, or standard product showcase) */}
        <div
          style={
            partner.defaultBg ? { backgroundColor: partner.defaultBg } : undefined
          }
          className={`relative w-full h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            partner.defaultPaddingClass ?? ""
          } ${
            hasSwap
              ? isActive
                ? "opacity-0"
                : "opacity-100 group-hover:opacity-0"
              : "group-hover:scale-105"
          }`}
        >
          <div className="relative w-full h-full">
            <Image
              src={partner.imageSrc}
              alt={partner.imageAlt}
              fill
              sizes="(max-width: 768px) 88vw, 42vw"
              className={
                partner.fullBleed
                  ? "object-contain object-center"
                  : "object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
              }
            />
          </div>
        </div>

        {/* Hover / Active Illuminated Color Image */}
        {partner.hoverImageSrc && (
          <div
            style={
              partner.hoverBg ? { backgroundColor: partner.hoverBg } : undefined
            }
            className={`pointer-events-none absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? "opacity-100 scale-[1.02]"
                : "opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-[1.02]"
            }`}
          >
            <Image
              src={partner.hoverImageSrc}
              alt={`${partner.name} illuminated view`}
              fill
              sizes="(max-width: 768px) 88vw, 42vw"
              className="object-contain object-center"
            />
          </div>
        )}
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
        className={`transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          inView
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0 -translate-x-8 sm:-translate-x-12"
        } ${isTextLeft ? "order-1" : "order-2 md:order-1"}`}
      >
        {isTextLeft ? textBlock : imageBlock}
      </div>

      {/* Right Column */}
      <div
        className={`transition-all duration-[850ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          inView
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0 translate-x-8 sm:translate-x-12"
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
  const { ref: headingRef, inView: headingInView } = useInView<HTMLDivElement>({
    threshold: 0.2,
    rootMargin: "0px 0px -30px 0px",
  });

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
      className="relative w-full bg-[#FFF2E2] pt-10 sm:pt-12 md:pt-14 pb-16 sm:pb-24 md:pb-28 px-4 min-[375px]:px-6 sm:px-[7.3%] overflow-x-clip"
    >
      {/* Section Headline */}
      <div
        ref={headingRef}
        className={`mx-auto max-w-[1200px] text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
