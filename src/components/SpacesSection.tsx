"use client";

import { useInView } from "@/hooks/useInView";

function WaterFiltrationIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* 3 down arrows */}
      <path
        d="M23 11v6m0 0-2-2m2 2 2-2M32 11v6m0 0-2-2m2 2 2-2M41 11v6m0 0-2-2m2 2 2-2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Funnel */}
      <path d="M21 20h22l-8 10v5l-6-2v-3l-8-10z" fill="currentColor" />
      {/* Droplet */}
      <path d="M32 36c2 2.4 3 4 3 5.2a3 3 0 1 1-6 0c0-1.2 1-2.8 3-5.2z" fill="currentColor" />
      {/* Beaker with water */}
      <path
        d="M20 27v21a3 3 0 0 0 3 3h18a3 3 0 0 0 3-3V27"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M20 44c3-1.6 6-1.6 9 0s6 1.6 9 0 4.5-1.2 6 0v4a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-4z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

function PumpsIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* Top inlet flange */}
      <rect x="26" y="16" width="10" height="4" rx="1" fill="currentColor" />
      <rect x="28" y="20" width="6" height="5" fill="currentColor" />
      {/* Pump volute + motor housing */}
      <circle cx="29" cy="34" r="10" fill="currentColor" />
      <rect x="33" y="24" width="15" height="20" rx="5" fill="currentColor" />
      {/* Motor cooling ribs */}
      <path d="M36 28h10M36 32h10M36 36h10M36 40h10" stroke="var(--tile-bg, #FFF9F2)" strokeWidth="1.8" strokeLinecap="round" />
      {/* Left suction pipe */}
      <rect x="13" y="31" width="7" height="6" rx="1" fill="currentColor" />
      <rect x="11" y="29" width="3" height="10" rx="1" fill="currentColor" />
      {/* Base stand */}
      <path d="M22 44h23v4H22zM19 48h29v2.5H19z" fill="currentColor" />
    </svg>
  );
}

function HeatingSolutionsIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* House roof & body */}
      <path
        d="M12 28l18-13 18 13"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 26v21h19V26l-9.5-7L17 26z"
        fill="currentColor"
      />
      {/* Flame inside house */}
      <path
        d="M27.5 31c2.8 2.8 4 5.2 4 7.6a4.5 4.5 0 1 1-9 0c0-2.1 1.3-4.1 2.8-5.4.3 1.4 1.1 2.2 2.2 2.4-.5-1.5-.3-3.1 0-4.6z"
        fill="var(--tile-bg, #FFF9F2)"
      />
      {/* Digital thermostat controller */}
      <rect
        x="36"
        y="25"
        width="13"
        height="24"
        rx="3"
        fill="var(--tile-bg, #FFF9F2)"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* Thermometer inside controller */}
      <path d="M42.5 30v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="42.5" cy="42" r="2.8" fill="currentColor" />
    </svg>
  );
}

function PlumbingIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* Pipe elbow */}
      <rect x="42" y="13" width="4" height="13" rx="1" fill="currentColor" />
      <path
        d="M42 15H27a7 7 0 0 0-7 7v8h9v-6a2 2 0 0 1 2-2h11v-7z"
        fill="currentColor"
      />
      <rect x="18" y="30" width="13" height="3.5" rx="1" fill="currentColor" />
      {/* Water droplet */}
      <path d="M24.5 37c2.7 3.4 4.2 5.7 4.2 7.6a4.2 4.2 0 1 1-8.4 0c0-1.9 1.5-4.2 4.2-7.6z" fill="currentColor" />
      {/* Angled wrench */}
      <path
        d="M41.5 29.5a6.5 6.5 0 0 0-7.7 7.8l10.8 10.8a3 3 0 0 0 4.2-4.2L38 33.1l2.8-2.8 3.2 1.2a6.5 6.5 0 0 0-2.5-2z"
        fill="currentColor"
      />
    </svg>
  );
}

function ElectricAppliancesIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* Lid */}
      <rect x="24" y="12" width="16" height="3.5" rx="1.5" fill="currentColor" />
      <rect x="29" y="10" width="6" height="2.5" rx="1" fill="currentColor" />
      {/* Pitcher jar + handle */}
      <path
        d="M20 17h24l-2.8 20H22.8L20 17z"
        fill="currentColor"
      />
      <path
        d="M43 20h3.5a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H42"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Pitcher vertical measurement lines */}
      <path d="M27 21l1 12M32 21v12M37 21l-1 12" stroke="var(--tile-bg, #FFF9F2)" strokeWidth="1.7" strokeLinecap="round" />
      {/* Base */}
      <path d="M23 39h18l2.5 11.5h-23L23 39z" fill="currentColor" />
      <circle cx="32" cy="44.5" r="2.6" fill="var(--tile-bg, #FFF9F2)" />
      <rect x="22" y="51.5" width="4" height="2" rx="1" fill="currentColor" />
      <rect x="38" y="51.5" width="4" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}

function KitchenIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* Tall fridge/pantry on left */}
      <rect x="14" y="15" width="9" height="19" rx="1" fill="currentColor" />
      <rect x="14" y="36" width="9" height="14" rx="1" fill="currentColor" />
      {/* Top wall cabinets */}
      <rect x="25" y="15" width="12" height="7" rx="1" fill="currentColor" />
      <rect x="39" y="15" width="11" height="7" rx="1" fill="currentColor" />
      {/* Hanging utensils */}
      <path d="M40 24h9M42 24v4M45 24v5M48 24v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Range hood */}
      <path d="M28 24h7l2 4H26l2-4z" fill="currentColor" />
      {/* Lower counter & oven */}
      <rect x="25" y="34" width="25" height="3" fill="currentColor" />
      <rect x="25" y="38" width="12" height="12" rx="1" fill="currentColor" />
      <rect x="27.5" y="41" width="7" height="5.5" rx="0.5" fill="var(--tile-bg, #FFF9F2)" />
      <rect x="39" y="38" width="11" height="12" rx="1" fill="currentColor" />
      {/* Faucet */}
      <path d="M44 34v-4a2 2 0 0 1 4 0v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function TileAdhesiveIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      <defs>
        <clipPath id="tile-grid-clip">
          <rect x="16" y="16" width="32" height="32" rx="2" />
        </clipPath>
      </defs>
      <rect
        x="16"
        y="16"
        width="32"
        height="32"
        rx="2"
        fill="currentColor"
        opacity="0.22"
      />
      <g clipPath="url(#tile-grid-clip)">
        <g transform="rotate(45 32 32)">
          {[-16, -4, 8, 20].map((y) =>
            [-16, -4, 8, 20].map((x) => (
              <rect
                key={`${x}-${y}`}
                x={32 + x}
                y={32 + y}
                width="9.5"
                height="9.5"
                rx="0.8"
                fill="currentColor"
              />
            ))
          )}
        </g>
      </g>
      <rect
        x="15.5"
        y="15.5"
        width="33"
        height="33"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function ManholesIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      {/* Outer ring */}
      <circle cx="32" cy="32" r="19" fill="currentColor" />
      <circle cx="32" cy="32" r="10.5" fill="var(--tile-bg, #FFF9F2)" />
      {/* Vertical grate slots */}
      <rect x="24.5" y="23" width="2.6" height="18" rx="1.2" fill="currentColor" />
      <rect x="30.7" y="22" width="2.6" height="20" rx="1.2" fill="currentColor" />
      <rect x="36.9" y="23" width="2.6" height="18" rx="1.2" fill="currentColor" />
      {/* Perimeter bolt holes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const bx = (32 + Math.cos(rad) * 14.8).toFixed(2);
        const by = (32 + Math.sin(rad) * 14.8).toFixed(2);
        return <circle key={deg} cx={bx} cy={by} r="1.5" fill="var(--tile-bg, #FFF9F2)" />;
      })}
    </svg>
  );
}

interface SpaceCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const CATEGORIES: SpaceCategory[] = [
  { id: "filtration", label: "Water Filtration", icon: <WaterFiltrationIcon /> },
  { id: "pumps", label: "Pumps", icon: <PumpsIcon /> },
  { id: "heating", label: "Heating\nSolutions", icon: <HeatingSolutionsIcon /> },
  { id: "plumbing", label: "Plumbing", icon: <PlumbingIcon /> },
  { id: "appliances", label: "Electric\nAppliances", icon: <ElectricAppliancesIcon /> },
  { id: "kitchen", label: "Kitchen", icon: <KitchenIcon /> },
  { id: "adhesive", label: "Tile Adhesive\n& Chemicals", icon: <TileAdhesiveIcon /> },
  { id: "manholes", label: "Manholes &\nDrainages", icon: <ManholesIcon /> },
];

export function SpacesSection() {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <section
      ref={ref}
      className="relative z-20 -mt-6 rounded-t-[24px] sm:rounded-t-[30px] w-full bg-[#FFF2E2] shadow-[0_-14px_40px_rgba(0,0,0,0.12)] overflow-x-clip"
    >
      {/* Full-Width Top Orange Banner Bridging Hero & Spaces */}
      <div
        style={{ backgroundColor: "#E2762B" }}
        className="w-full rounded-t-[24px] sm:rounded-t-[30px] bg-[#E2762B] py-12 sm:py-16 md:py-20 px-6 sm:px-[7.3%]"
      >
        <div className="mx-auto max-w-[1320px] flex flex-col items-center justify-center text-center">
          <p className="font-display tracking-[-0.015em] leading-[1.06] text-[2.45rem] min-[375px]:text-[2.85rem] sm:text-[3.9rem] md:text-[4.8rem] lg:text-[5.75rem]">
            <span className="font-medium italic text-white/95">
              An Essence of{" "}
            </span>
            <span className="font-bold not-italic text-white">Space</span>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] pt-10 sm:pt-14 md:pt-16 pb-14 sm:pb-20 md:pb-24 px-4 sm:px-[4.5%]">
        {/* Centered Single-Line Section Heading */}
        <h2
          className={`text-center text-[#E2762B] font-extrabold uppercase tracking-[-0.015em] leading-[1.12] text-[1.45rem] min-[375px]:text-[1.65rem] sm:text-[2.2rem] md:text-[2.6rem] lg:text-[2.95rem] md:whitespace-nowrap mb-10 sm:mb-12 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-6 scale-[0.97]"
          }`}
        >
          WHAT WE BRING TO EVERY SPACE
        </h2>

        {/* Symmetric 4 x 2 Checkerboard Tile Grid */}
        <div className="rounded-2xl overflow-hidden border border-[#0D3E62]/10 shadow-[0_14px_38px_rgba(13,62,98,0.06)] grid grid-cols-2 md:grid-cols-4">
          {CATEGORIES.map((item, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const isWarmShade = (row + col) % 2 === 1;
            const revealFrom =
              col === 0
                ? "-translate-x-10"
                : col === 3
                  ? "translate-x-10"
                  : "translate-y-8 scale-95";

            return (
              <div
                key={item.id}
                className={`group relative flex flex-col items-center justify-center text-center min-h-[185px] sm:min-h-[215px] lg:min-h-[245px] px-5 py-8 sm:py-10 cursor-pointer transition-all duration-300 ${
                  row === 1 ? "md:border-t md:border-[#0D3E62]/10" : ""
                } ${
                  isWarmShade
                    ? "bg-[#FCE8D0] [--tile-bg:#FCE8D0]"
                    : "bg-[#FFF9F2] [--tile-bg:#FFF9F2]"
                } hover:bg-[#E2762B] hover:[--tile-bg:#E2762B]`}
              >
                <div
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className={`flex flex-col items-center transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    inView
                      ? "opacity-100 translate-x-0 translate-y-0 scale-100"
                      : `opacity-0 ${revealFrom}`
                  }`}
                >
                  <div className="text-[#E2762B] group-hover:text-white transition-all duration-300 group-hover:scale-110 [&>svg]:w-[60px] [&>svg]:h-[60px] sm:[&>svg]:w-[72px] sm:[&>svg]:h-[72px] lg:[&>svg]:w-[82px] lg:[&>svg]:h-[82px]">
                    {item.icon}
                  </div>
                  <span className="mt-4 sm:mt-5 whitespace-pre-line text-[#1F1F1F] group-hover:text-white font-semibold leading-[1.3] text-[0.95rem] sm:text-[1.06rem] lg:text-[1.15rem] transition-colors duration-300">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
