"use client";

import { useInView } from "@/hooks/useInView";

function ExperienceIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* 5 stars arched around person */}
      <path
        d="M32 7l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L32 7z"
        fill="currentColor"
      />
      <path
        d="M19.5 11.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.3 1.1-2.2z"
        fill="currentColor"
      />
      <path
        d="M44.5 11.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.3 1.1-2.2z"
        fill="currentColor"
      />
      <path
        d="M12.5 22l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3 1-2z"
        fill="currentColor"
      />
      <path
        d="M51.5 22l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3 1-2z"
        fill="currentColor"
      />
      {/* Person head & shoulders */}
      <circle cx="32" cy="27" r="6.5" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M17.5 48.5c0-6.8 6.5-11 14.5-11 2.6 0 5 .5 7.1 1.4"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M17.5 48.5h19"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Checkmark badge */}
      <circle cx="44" cy="46.5" r="7.5" fill="currentColor" />
      <path
        d="M40.6 46.6l2.3 2.3 4.6-4.7"
        stroke="#E2762B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QualityLayersIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* Top diamond layer */}
      <path
        d="M29 10L8 20.5 29 31l21-10.5L29 10z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Middle layer */}
      <path
        d="M8 28.5L29 39l6.5-3.3"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom layer */}
      <path
        d="M8 36.5L29 47l5-2.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Star badge */}
      <circle
        cx="44.5"
        cy="41.5"
        r="11.5"
        fill="#E2762B"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M44.5 34.2l2.1 4.4 4.8.7-3.5 3.4.8 4.8-4.2-2.3-4.3 2.3.9-4.8-3.5-3.4 4.8-.7 2.1-4.4z"
        fill="currentColor"
      />
    </svg>
  );
}

function ExpertTeamIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* Left member */}
      <circle cx="16.5" cy="24" r="5.5" fill="currentColor" />
      <path
        d="M7 43c0-5 4.2-8.5 9.5-8.5 2 0 3.9.5 5.4 1.4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M7 43h12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Right member */}
      <circle cx="47.5" cy="24" r="5.5" fill="currentColor" />
      <path
        d="M57 43c0-5-4.2-8.5-9.5-8.5-2 0-3.9.5-5.4 1.4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M45 43h12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Center lead member */}
      <circle cx="32" cy="22" r="6.5" fill="currentColor" />
      <path
        d="M19.5 47c0-6.2 5.6-10.5 12.5-10.5S44.5 40.8 44.5 47H19.5z"
        fill="#E2762B"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ConsultationIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* Speech bubbles */}
      <path
        d="M19 10h16v10H26l-4 3.5V20h-3V10z"
        fill="currentColor"
      />
      <path
        d="M22 14h2M26 14h2M30 14h2"
        stroke="#E2762B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M36 14h14v10h-3v3.5L43 24h-7V14z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Left seated person & chair */}
      <circle cx="20" cy="30" r="4" fill="currentColor" />
      <path
        d="M12 36v13h8M16 49v5M16 36l4 9h7l2 8"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Small table */}
      <path
        d="M27 42h11M32.5 42v12M29 54h7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Right standing consultant */}
      <circle cx="45" cy="30" r="4" fill="currentColor" />
      <path
        d="M38 39l7-3 6 4v9h-2.5v6h-7v-6H39v-10z"
        fill="currentColor"
      />
    </svg>
  );
}

function CompleteSolutionsIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* Radiant bulb rays */}
      <path
        d="M36 7v4M22 12l2.8 2.8M50 12l-2.8 2.8M17 24h4M51 24h4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Solid bulb with checkmark */}
      <path
        d="M36 14c-6 0-10.5 4.5-10.5 10 0 3.7 2 6.6 4.5 8.5v3.5h12v-3.5c2.5-1.9 4.5-4.8 4.5-8.5 0-5.5-4.5-10-10.5-10z"
        fill="currentColor"
      />
      <path
        d="M31.5 24l3 3 5.5-5.5"
        stroke="#E2762B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 39h8"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Open hand below */}
      <path
        d="M11 45h7v9h-7v-9z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M18 46h12.5c2 0 3.5 1.2 4 2.5h11.5c1.8 0 3 1.2 3 2.5 0 1.4-1.5 2.7-4 3.4l-13 2.6c-2.5.4-5 .2-7.5-.7L18 53"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SustainableLivingIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 sm:w-14 sm:h-14"
      aria-hidden="true"
    >
      {/* Rays around eco bulb */}
      <path
        d="M32 6v4M18 11l2.8 2.8M46 11l-2.8 2.8M13 22h4M47 22h4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Lightbulb outline */}
      <path
        d="M32 13c-5.8 0-10 4.3-10 9.6 0 3.5 1.9 6.3 4.3 8.1v3.8h11.4v-3.8c2.4-1.8 4.3-4.6 4.3-8.1 0-5.3-4.2-9.6-10-9.6z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Leaf inside bulb */}
      <path
        d="M32 18c3.5 1.8 4.8 5.2 3.2 8.2-1.5 2.4-4.8 2.4-6.4 0C27.2 23.2 28.5 19.8 32 18z"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M32 20v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M27.5 37.5h9M29 40.5h6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Two cradling hands */}
      <path
        d="M11 32v14l9 7h4v-7l-5-4.5v-8.5c0-1.6-2.5-1.6-2.5 0V40L14 37.5V32c0-1.6-3-1.6-3 0z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M53 32v14l-9 7h-4v-7l5-4.5v-8.5c0-1.6 2.5-1.6 2.5 0V40l2.5-2.5V32c0-1.6 3-1.6 3 0z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface EssenceFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: EssenceFeatureItem[] = [
  {
    id: "experience",
    title: "37+ YEARS OF EXPERIENCE",
    description:
      "Decades of expertise, thousands of projects, & relationships built on trust.",
    icon: <ExperienceIcon />,
  },
  {
    id: "quality",
    title: "PREMIUM QUALITY",
    description:
      "Globally trusted brands and premium materials, chosen to last.",
    icon: <QualityLayersIcon />,
  },
  {
    id: "team",
    title: "EXPERT TEAM",
    description:
      "Experienced professionals bringing knowledge, precision, and care to every project.",
    icon: <ExpertTeamIcon />,
  },
  {
    id: "consultation",
    title: "PERSONALISED CONSULTATION",
    description:
      "Tailored recommendations that understand your space, needs, and lifestyle.",
    icon: <ConsultationIcon />,
  },
  {
    id: "solutions",
    title: "COMPLETE SOLUTIONS",
    description:
      "Beyond selling products. From selection to installation support, we're with you throughout.",
    icon: <CompleteSolutionsIcon />,
  },
  {
    id: "sustainable",
    title: "SUSTAINABLE LIVING",
    description:
      "Eco-friendly, efficient solutions designed for modern homes and a better tomorrow.",
    icon: <SustainableLivingIcon />,
  },
];

export function EssenceFeaturesSection() {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#E2762B" }}
      className="w-full bg-[#E2762B] text-white py-16 sm:py-22 md:py-28 px-6 sm:px-[7.3%] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Section Heading — enters from left */}
        <div
          className={`lg:col-span-5 lg:sticky lg:top-28 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10 sm:-translate-x-12"
          }`}
        >
          <h2 className="text-white font-extrabold uppercase tracking-[-0.02em] leading-[1.04] text-[2.4rem] min-[375px]:text-[2.75rem] sm:text-[3.4rem] lg:text-[3.75rem]">
            <span className="block">WHAT SETS</span>
            <span className="block">THE ESSENCE</span>
            <span className="block">APART</span>
          </h2>
        </div>

        {/* 2-Column x 3-Row Feature Grid — left col from center, right col from right */}
        <div className="lg:col-span-7 grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-10 gap-y-12 sm:gap-y-14">
          {FEATURES.map((feature, index) => {
            const revealFrom =
              index % 2 === 1
                ? "translate-x-10 sm:translate-x-12"
                : "translate-y-8 scale-[0.97]";

            return (
              <div
                key={feature.id}
                style={{ transitionDelay: `${index * 95}ms` }}
                className={`group flex flex-col items-start transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView
                    ? "opacity-100 translate-x-0 translate-y-0 scale-100"
                    : `opacity-0 ${revealFrom}`
                }`}
              >
                <div className="text-white mb-4 transition-transform duration-300 ease-out group-hover:scale-110">
                  {feature.icon}
                </div>

                <h3 className="text-white font-extrabold uppercase tracking-[0.015em] leading-snug text-[0.98rem] sm:text-[1.05rem]">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-[#FFF2E6]/95 font-normal leading-[1.58] text-[0.92rem] sm:text-[0.98rem] max-w-[300px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
