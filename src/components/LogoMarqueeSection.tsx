"use client";

import {
  AOSmithLogo,
  AquiniLogo,
  AstralPipesLogo,
  AtamLogo,
  CromptonLogo,
  GrundfosLogo,
  HavellsLogo,
  HindwareLogo,
  JasperLogo,
  KingPureLogo,
  PolycabLogo,
  SystemKanThermLogo,
} from "./PartnerLogos";

interface MarqueeLogoItem {
  id: string;
  name: string;
  logo: React.ReactNode;
}

const ROW_ONE_LOGOS: MarqueeLogoItem[] = [
  { id: "astral", name: "Astral Pipes", logo: <AstralPipesLogo /> },
  { id: "jasper", name: "Jasper", logo: <JasperLogo /> },
  { id: "grundfos", name: "Grundfos", logo: <GrundfosLogo /> },
  { id: "aosmith", name: "AO Smith", logo: <AOSmithLogo /> },
  { id: "aquini", name: "Aquini", logo: <AquiniLogo /> },
  { id: "crompton", name: "Crompton", logo: <CromptonLogo /> },
];

const ROW_TWO_LOGOS: MarqueeLogoItem[] = [
  { id: "kingpure", name: "King Pure", logo: <KingPureLogo /> },
  { id: "hindware", name: "Hindware", logo: <HindwareLogo /> },
  { id: "atam", name: "Atam", logo: <AtamLogo /> },
  { id: "havells", name: "Havells", logo: <HavellsLogo /> },
  { id: "kantherm", name: "System KAN-therm", logo: <SystemKanThermLogo /> },
  { id: "polycab", name: "Polycab", logo: <PolycabLogo /> },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: MarqueeLogoItem[];
  direction: "left" | "right";
}) {
  const trackItems = [...items, ...items];

  return (
    <div className="group relative w-full overflow-hidden">
      <div
        className={`flex w-max items-center gap-5 sm:gap-6 pr-5 sm:pr-6 will-change-transform group-hover:[animation-play-state:paused] ${
          direction === "right"
            ? "animate-marquee-right"
            : "animate-marquee-left"
        }`}
      >
        {trackItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            aria-hidden={idx >= items.length}
            className="shrink-0 w-[180px] sm:w-[220px] md:w-[245px] lg:w-[260px] h-[104px] sm:h-[122px] md:h-[132px] bg-white px-5 py-4 flex items-center justify-center shadow-[0_6px_22px_rgba(13,62,98,0.05)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <div className="w-full h-full flex items-center justify-center [&>svg]:max-h-[82px] [&>svg]:w-auto [&>svg]:max-w-full">
              {item.logo}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoMarqueeSection() {
  return (
    <section className="relative w-full bg-[#FFF2E2] py-14 sm:py-20 md:py-24 overflow-hidden">
      {/* Subtle Left & Right Cream Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 md:w-28 z-10 bg-gradient-to-r from-[#FFF2E2] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 md:w-28 z-10 bg-gradient-to-l from-[#FFF2E2] to-transparent"
      />

      <div className="flex flex-col gap-5 sm:gap-7">
        {/* Row 1: 6 logos moving Left -> Right */}
        <MarqueeRow items={ROW_ONE_LOGOS} direction="right" />

        {/* Row 2: 6 logos moving Right -> Left */}
        <MarqueeRow items={ROW_TWO_LOGOS} direction="left" />
      </div>
    </section>
  );
}
