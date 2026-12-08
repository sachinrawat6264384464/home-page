import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BRANDS } from "@/data/brands";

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

const ORIGIN_POINTS = [
  {
    index: "01",
    label: "Since 1989",
    title: "Built on Integrity & Trust",
    detail:
      "Ethical business practices, complete transparency, and an uncompromising commitment to lasting quality across every project.",
  },
  {
    index: "02",
    label: "37+ Years",
    title: "Family-Oriented Culture",
    detail:
      "Long-term partnerships forged through loyalty and care with homeowners, architects, dealers, and global manufacturers.",
  },
  {
    index: "03",
    label: "Global Standards",
    title: "Luxury & Essentials",
    detail:
      "World-class lighting, bathroom fixtures, and precision piping systems curated carefully from leading international brands.",
  },
];

const MILESTONES = [
  { value: "1989", label: "Year Established" },
  { value: "37+", label: "Years of Legacy" },
  { value: `${BRANDS.length}+`, label: "Global Brands" },
  { value: "4,000+", label: "Curated Products" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF2E2] text-[#1F1F1F] flex flex-col overflow-x-clip">
      {/* Editorial Header */}
      <header className="w-full px-5 sm:px-[7.3%] py-4 sm:py-5 flex items-center justify-between bg-[#FFF2E2]">
        <Link href="/" aria-label="Harish Home" className="inline-block">
          <Image
            src="/harish-brand-logo.png"
            alt="Harish — Serving You With Integrity Since '89"
            width={242}
            height={68}
            priority
            className="w-[125px] sm:w-[150px] h-auto"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7"
        >
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#0D3E62]/80 hover:text-[#E2762B] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            aria-current="page"
            className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#E2762B]"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-4 py-1.5 rounded-[4px] bg-[#E2762B] hover:bg-[#cc6420] text-xs sm:text-sm font-semibold tracking-[0.03em] text-white transition-colors"
          >
            Contact Us
          </Link>
        </nav>
      </header>

      {/* Band 1: Architectural Heritage Hero */}
      <section
        aria-labelledby="about-hero-heading"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] pt-10 pb-14 sm:pt-14 sm:pb-16"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <ScrollReveal direction="left">
            <h1
              id="about-hero-heading"
              className="max-w-4xl font-extrabold uppercase tracking-[-0.025em] leading-[1.06] text-[2rem] sm:text-[3rem] lg:text-[3.75rem]"
            >
              <span className="text-[#0D3E62]">Thirty-Seven Years of </span>
              <span className="font-display italic font-medium lowercase text-[#E2762B] tracking-normal">
                curating{" "}
              </span>
              <span className="text-[#E2762B]">Timeless Spaces</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] sm:text-[17px] leading-[1.75] text-[#3B3B3B]">
              From essential piping infrastructure to architectural lighting and
              luxury bathroom fixtures, Harish Sanitations brings quiet precision,
              integrity, and global craftsmanship into every space we touch.
            </p>
          </ScrollReveal>

          {/* Architectural Milestone Cards (clean cards, no divider lines) */}
          <ScrollReveal direction="center" delay={120}>
            <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {MILESTONES.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/80 px-5 py-5 sm:py-6 shadow-[0_10px_28px_rgba(13,62,98,0.05)]"
                >
                  <p className="text-[1.75rem] sm:text-[2.25rem] font-extrabold tracking-[-0.03em] text-[#E2762B] leading-none">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#0D3E62]/75">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Band 2: The Origin of Our Essence (Clean Editorial Spread, No Hero Photo) */}
      <section
        aria-labelledby="origin-heading"
        className="w-full bg-[#FFF8EF] px-5 sm:px-[7.3%] py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Title & Pull-Quote */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <h2
              id="origin-heading"
              className="font-extrabold uppercase tracking-[-0.02em] leading-[1.08] text-[1.95rem] sm:text-[2.5rem] lg:text-[2.85rem] text-[#E2762B]"
            >
              The Origin of Our Essence
            </h2>

            <blockquote className="mt-6 rounded-xl bg-white/85 px-6 py-5 font-display italic text-lg sm:text-[1.35rem] leading-[1.5] text-[#0D3E62] shadow-[0_10px_28px_rgba(13,62,98,0.05)]">
              &ldquo;True luxury lies in getting the essentials right.&rdquo;
            </blockquote>
          </ScrollReveal>

          {/* Right Origin Story */}
          <ScrollReveal direction="right" delay={100} className="lg:col-span-7">
            <div className="space-y-5 text-[#2E2E2E] text-[15px] sm:text-[17px] leading-[1.82]">
              {ORIGIN_PARAGRAPHS.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Band 3: Core Architectural Pillars (Framed Black Box with Left & Right Gap) */}
      <section
        aria-labelledby="pillars-heading"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] py-10 sm:py-14"
      >
        <div className="mx-auto w-full max-w-[1200px] rounded-2xl bg-[#141619] text-white px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_60px_rgba(15,18,22,0.16)]">
          <ScrollReveal direction="left">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2
                  id="pillars-heading"
                  className="font-extrabold uppercase tracking-[-0.02em] text-[1.75rem] sm:text-[2.35rem] text-[#E2762B] leading-tight"
                >
                  Three Pillars Since 1989
                </h2>
              </div>
              <p className="max-w-sm text-sm text-white/70 leading-relaxed">
                Values that guide every consultation, product selection, and
                showroom partnership.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            {ORIGIN_POINTS.map((point, idx) => (
              <ScrollReveal
                key={point.index}
                direction="center"
                delay={idx * 90}
                className="rounded-xl bg-white/[0.04] p-6 sm:p-7 hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#E2762B]">
                    {point.index}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    {point.label}
                  </span>
                </div>
                <h3 className="mt-4 text-lg sm:text-xl font-bold text-white">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-white/70 leading-[1.75]">
                  {point.detail}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Director's Notes on Essence */}
      <section
        aria-labelledby="director-heading"
        className="w-full bg-[#FFF8EF] px-5 sm:px-[7.3%] py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Portrait */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[430px]">
              <div className="overflow-hidden rounded-2xl bg-[#7A7977] shadow-[0_20px_50px_rgba(31,31,31,0.1)]">
                <Image
                  src="/director-harish-thakur.jpg"
                  alt="Harish Thakur, Managing Director of Harish Sanitation Group"
                  width={496}
                  height={720}
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              </div>
              <div className="mt-4 rounded-xl bg-white/80 px-5 py-3.5 shadow-[0_8px_24px_rgba(13,62,98,0.05)]">
                <p className="text-base sm:text-lg font-bold text-[#0D3E62]">
                  Harish Thakur
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-[0.12em] text-[#5A5A5A]">
                  Managing Director &middot; Harish Sanitation Group
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Leadership Note */}
          <ScrollReveal direction="right" delay={120} className="lg:col-span-7">
            <h2
              id="director-heading"
              className="font-extrabold uppercase tracking-[-0.02em] leading-[1.06] text-[1.9rem] sm:text-[2.55rem] lg:text-[3rem]"
            >
              <span className="text-[#0D3E62]">Director&apos;s Notes </span>
              <span className="font-display italic font-medium lowercase text-[#E2762B] tracking-normal">
                on{" "}
              </span>
              <span className="text-[#E2762B]">Essence</span>
            </h2>

            <p className="mt-6 font-display italic text-lg sm:text-[1.35rem] text-[#0D3E62] leading-[1.45]">
              &ldquo;At Harish Sanitation, we believe a home is not simply built;
              it is felt.&rdquo;
            </p>

            <div className="mt-6 space-y-4 text-[#2B2B2B] text-[15px] sm:text-[16.5px] leading-[1.8]">
              {DIRECTOR_PARAGRAPHS.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Band 5: Partner Ecosystem & Showroom Invitation */}
      <section
        aria-labelledby="partners-heading"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <ScrollReveal direction="center">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  id="partners-heading"
                  className="font-extrabold uppercase tracking-[-0.02em] text-[1.65rem] sm:text-[2.2rem]"
                >
                  <span className="text-[#0D3E62]">World-Class Partners </span>
                  <span className="text-[#E2762B]">Under One Roof</span>
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center self-start md:self-auto px-5 py-2.5 rounded-[4px] bg-[#E2762B] hover:bg-[#cc6420] text-xs sm:text-sm font-semibold tracking-[0.04em] text-white transition-colors"
              >
                Book Showroom Visit &rarr;
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group rounded-xl bg-white px-4 py-5 flex items-center justify-center shadow-[0_8px_22px_rgba(13,62,98,0.05)] hover:shadow-[0_14px_30px_rgba(226,118,43,0.14)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-full h-11 flex items-center justify-center [&>svg]:max-h-9 [&>svg]:w-auto [&>svg]:max-w-full">
                  <BrandLogo slug={brand.slug} />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-white/75 px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#4A4A4A] shadow-[0_8px_24px_rgba(13,62,98,0.04)]">
            <p>
              Visit the <strong className="text-[#0D3E62]">Harish Sanitations</strong>{" "}
              showroom to experience architectural lighting and fixtures firsthand.
            </p>
            <a
              href="https://maps.app.goo.gl/yEEL55kVHV4u3CDXA"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#D66A15] hover:underline whitespace-nowrap"
            >
              View Showroom on Google Maps &rarr;
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
