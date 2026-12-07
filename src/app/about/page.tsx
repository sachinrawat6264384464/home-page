import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TypewriterParagraphs } from "@/components/TypewriterParagraphs";

const ORIGIN_PARAGRAPHS = [
  "Every space carries an essence, a quiet balance of form, flow, and function that makes it feel complete. At Harish Sanitations, this has been our pursuit since 1989.",
  "Established as a name built on quality, transparency, and ethical business practices, Harish Sanitations has grown into a leading presence in the piping and bathroom fixtures industry. Our family-oriented culture has shaped the way we work with loyalty, collaboration, and long-term relationships at the center of every partnership, whether with customers, dealers, or global brands.",
  "As we now expand into luxury and premium-end products, our focus remains unchanged: to elevate everyday spaces by bringing world-class bathroom fixtures and piping solutions from top manufacturers globally. This is not a departure from who we are; it is an extension of the same values that have guided us for over three decades: integrity, craftsmanship, and an understanding that true luxury lies in getting the essentials right.",
];

const DIRECTOR_PARAGRAPHS = [
  "At Harish Sanitation, we believe a home is not simply built; it is felt. In the quiet reliability of water that flows exactly as it should. In the warmth of a room, be present without effort. In fixtures that disappear into the background because they simply work.",
  "With over 37+ years of experience in the industry, our commitment to quality, innovation, and sustainability drives everything we offer. We don't just provide products; we provide the essence that completes a space.",
  "Comfort and functionality remain at the heart of every plumbing and bathroom solution we deliver. As our offerings evolve toward more premium, design-led products, our craftsmanship and attention to detail remain constant. We are, and will always be, dedicated to exceptional service and the lasting relationships we build with every customer who trusts us with their space.",
];

const HERITAGE_PILLARS = [
  {
    number: "01",
    tag: "SINCE 1989",
    title: "Built on Integrity & Trust",
    description:
      "Over three decades of ethical business practices, transparency, and unwavering commitment to quality.",
  },
  {
    number: "02",
    tag: "37+ YEARS",
    title: "Family-Oriented Culture",
    description:
      "Loyalty, collaboration, and long-term relationships with customers, dealers, and global brands.",
  },
  {
    number: "03",
    tag: "GLOBAL EXCELLENCE",
    title: "Luxury & Premium Essentials",
    description:
      "World-class bathroom fixtures and piping solutions curated from leading manufacturers worldwide.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF2E2] text-[#1F1F1F] flex flex-col overflow-x-clip">
      {/* Top Bar */}
      <header className="w-full px-5 sm:px-[7.3%] py-5 flex items-center justify-between border-b border-[#E2762B]/15 bg-[#FFF2E2]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#1F1F1F] hover:text-[#E2762B] font-semibold text-sm sm:text-base transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="hidden sm:inline-flex rounded-full border border-[#1F1F1F]/20 hover:border-[#E2762B] hover:text-[#E2762B] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1F1F1F] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-[#E2762B] hover:bg-[#cc6420] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </header>

      {/* Section 1: The Origin of Our Essence */}
      <section
        aria-labelledby="origin-heading"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] py-12 sm:py-16 lg:py-20 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1240px]">
          {/* Editorial Header Strip */}
          <div className="pb-8 mb-9 sm:mb-11 border-b border-[#E2762B]/20 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
            <ScrollReveal direction="left" className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3.5">
                <span className="inline-block h-[2px] w-8 bg-[#E2762B]" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#1F1F1F]">
                  Harish Sanitations • Est. 1989
                </span>
              </div>

              <h1
                id="origin-heading"
                className="font-extrabold uppercase tracking-[-0.025em] leading-[1.02] text-[2.3rem] sm:text-[3.2rem] lg:text-[3.85rem]"
              >
                <span className="text-[#E2762B]">THE ORIGIN OF </span>
                <span className="block sm:inline text-[#1F1F1F]">
                  OUR ESSENCE
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={120}
              className="lg:col-span-4 lg:text-right"
            >
              <p className="font-display italic text-[#4A3B31] text-xl sm:text-[1.4rem] leading-snug">
                &ldquo;True luxury lies in getting the essentials right.&rdquo;
              </p>
            </ScrollReveal>
          </div>

          {/* Balanced Two-Column Editorial + Heritage Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Framed Editorial Story Card */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-7 flex"
            >
              <div className="w-full rounded-2xl bg-[#FFF9F2] border border-[#E2762B]/15 p-6 sm:p-9 lg:p-10 shadow-[0_14px_38px_rgba(120,62,20,0.06)] flex flex-col justify-between">
                <TypewriterParagraphs
                  paragraphs={ORIGIN_PARAGRAPHS}
                  startDelay={280}
                  totalDurationMs={3600}
                  className="space-y-5 text-[#222222] text-[15px] sm:text-[17px] leading-[1.76]"
                />

                <div className="mt-8 pt-5 border-t border-[#E2762B]/15 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="text-[#1F1F1F]">
                    Piping &amp; Bathware Pioneers
                  </span>
                  <span className="text-[#E2762B]">
                    Global Brand Partnerships
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Burnt Orange Milestone Card + 3 Numbered Pillars */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <ScrollReveal direction="right">
                <div
                  style={{ backgroundColor: "#E2762B" }}
                  className="rounded-2xl bg-[#E2762B] text-white p-6 sm:p-7 shadow-[0_14px_34px_rgba(226,118,43,0.22)] grid grid-cols-2 divide-x divide-white/25"
                >
                  <div className="pr-4">
                    <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      1989
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE6D1]">
                      Year Founded
                    </p>
                  </div>
                  <div className="pl-5">
                    <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      37+
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE6D1]">
                      Years of Legacy
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {HERITAGE_PILLARS.map((item, idx) => (
                <ScrollReveal
                  key={item.tag}
                  direction={idx === 1 ? "center" : "right"}
                  delay={(idx + 1) * 110}
                >
                  <div className="group rounded-2xl bg-[#FFF9F2] border border-[#E2762B]/15 hover:border-[#E2762B]/55 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 flex items-start gap-4">
                    <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E2762B]/12 text-[#E2762B] font-extrabold text-sm tracking-wider group-hover:bg-[#E2762B] group-hover:text-white transition-colors duration-300">
                      {item.number}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#E2762B]">
                        {item.tag}
                      </p>
                      <h2 className="mt-1 text-base sm:text-lg font-bold text-[#1F1F1F]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#4A4A4A] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Director's Notes on Essence */}
      <section
        aria-labelledby="director-heading"
        className="w-full bg-[#FFF8EF] border-t border-[#E2762B]/15 px-5 sm:px-[7.3%] py-14 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal
              direction="left"
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <h2
                id="director-heading"
                className="text-[#E2762B] font-extrabold uppercase tracking-[-0.02em] leading-[1.06] text-[2rem] sm:text-[2.75rem] lg:text-[3.2rem]"
              >
                DIRECTOR&apos;S NOTES
                <br />
                ON ESSENCE
              </h2>

              <TypewriterParagraphs
                paragraphs={DIRECTOR_PARAGRAPHS}
                startDelay={280}
                totalDurationMs={3600}
                className="mt-7 space-y-5 text-[#222222] text-[15px] sm:text-[16.5px] leading-[1.72]"
              />

              <div className="mt-8 pt-6 border-t border-[#E2762B]/15">
                <p className="text-base sm:text-lg font-bold italic text-[#1F1F1F]">
                  Harish Thakur
                </p>
                <p className="text-sm sm:text-base font-medium text-[#3B3B3B]">
                  Managing Director
                </p>
                <p className="text-sm text-[#5A5A5A]">
                  (Harish Sanitation Group)
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={140}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[460px] overflow-hidden rounded-2xl shadow-md border border-[#E2762B]/15 bg-[#7A7977]">
                <Image
                  src="/director-harish-thakur.jpg"
                  alt="Harish Thakur, Managing Director of Harish Sanitation Group"
                  width={496}
                  height={720}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
