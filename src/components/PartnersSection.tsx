"use client";

import Image from "next/image";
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

interface PartnerCardData {
  id: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
  logo: React.ReactNode;
}

const PARTNERS: PartnerCardData[] = [
  {
    id: "astral",
    name: "Astral Pipes",
    imageSrc: "/astral pipes.png",
    imageAlt: "Astral Pipes architectural plumbing showcase",
    logo: <AstralPipesLogo />,
  },
  {
    id: "jasper",
    name: "Jasper",
    imageSrc: "/jasper.png",
    imageAlt: "Jasper architectural water systems showcase",
    logo: <JasperLogo />,
  },
  {
    id: "aosmith",
    name: "AO Smith",
    imageSrc: "/ao smith.png",
    imageAlt: "AO Smith water heating and purification showcase",
    logo: <AOSmithLogo />,
  },
  {
    id: "grundfos",
    name: "Grundfos",
    imageSrc: "/cruntfors.png",
    imageAlt: "Grundfos pump systems architectural showcase",
    logo: <GrundfosLogo />,
  },
  {
    id: "kantherm",
    name: "System KAN-therm",
    imageSrc: "/system can therm.png",
    imageAlt: "System KAN-therm radiant and piping showcase",
    logo: <SystemKanThermLogo />,
  },
  {
    id: "aquini",
    name: "Aquini",
    imageSrc: "/auini.png",
    imageAlt: "Aquini European Excellence bathware showcase",
    logo: <AquiniLogo />,
  },
  {
    id: "crompton",
    name: "Crompton",
    imageSrc: "/cropton.png",
    imageAlt: "Crompton lighting and home appliances showcase",
    logo: <CromptonLogo />,
  },
];

function PartnerCard({
  partner,
  index,
  isLastOdd,
}: {
  partner: PartnerCardData;
  index: number;
  isLastOdd: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px",
  });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 2) * 100}ms` }}
      className={`group relative bg-white h-[165px] min-[375px]:h-[185px] sm:h-[235px] md:h-[260px] lg:h-[276px] px-4 min-[375px]:px-5 sm:px-8 lg:px-9 flex items-center justify-between gap-2 sm:gap-4 overflow-visible transition-all duration-500 ease-out lg:cursor-pointer lg:hover:-translate-y-1 lg:hover:shadow-[0_20px_48px_rgba(13,62,98,0.09)] ${
        isLastOdd ? "lg:col-span-2 lg:w-[calc(50%-1.25rem)] lg:mx-auto" : ""
      } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      {/* Left Side: Brand Logo */}
      <div className="relative z-10 w-[45%] sm:w-[46%] flex items-center justify-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:scale-[1.03]">
        {partner.logo}
      </div>

      {/* Right Side: Always visible on mobile/tablet; hidden & pops up on desktop (lg+) hover */}
      <div className="pointer-events-none relative w-[55%] sm:w-[54%] h-[106%] sm:h-[112%] flex items-center justify-center opacity-100 scale-100 translate-x-0 translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:opacity-0 lg:scale-75 lg:translate-x-6 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:scale-105 lg:group-hover:translate-x-0 lg:group-hover:translate-y-0">
        <div className="relative w-full h-full">
          <Image
            src={partner.imageSrc}
            alt={partner.imageAlt}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 42vw, 28vw"
            className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.14)] lg:drop-shadow-[0_16px_26px_rgba(0,0,0,0.16)]"
          />
        </div>
      </div>
    </div>
  );
}

export function PartnersSection() {
  const hasOddTail = PARTNERS.length % 2 === 1;

  return (
    <section className="w-full bg-[#FFF2E2] py-14 sm:py-20 md:py-24 lg:py-28 px-4 min-[375px]:px-6 sm:px-[7.3%]">
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
        {PARTNERS.map((partner, index) => (
          <PartnerCard
            key={partner.id}
            partner={partner}
            index={index}
            isLastOdd={hasOddTail && index === PARTNERS.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
