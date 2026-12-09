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

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF2E2] text-[#1F1F1F] flex flex-col overflow-x-clip">
      {/* Navigation Header */}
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
            className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#1F1F1F]/80 hover:text-[#E2762B] transition-colors"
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

      {/* Band 1: The Origin of Our Essence */}
      <section
        aria-labelledby="origin-heading"
        className="w-full bg-[#E2762B] text-white px-5 sm:px-[7.3%] py-16 sm:py-22 md:py-26"
      >
        <div className="mx-auto w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <h1
              id="origin-heading"
              className="font-extrabold uppercase tracking-[-0.02em] leading-[1.04] text-[2.35rem] min-[375px]:text-[2.65rem] sm:text-[3.3rem] lg:text-[3.7rem] text-white"
            >
              THE ORIGIN
              <br />
              OF OUR
              <br />
              ESSENCE
            </h1>

            <p className="mt-6 max-w-sm font-extrabold uppercase tracking-[0.015em] leading-snug text-[0.95rem] sm:text-[1.05rem] text-[#FFE6D1]">
              &ldquo;TRUE LUXURY LIES IN GETTING THE ESSENTIALS RIGHT.&rdquo;
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-7">
            <div className="space-y-6 font-normal text-[#FFF2E6]/95 text-[15.5px] sm:text-[17.5px] leading-[1.78]">
              {ORIGIN_PARAGRAPHS.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Band 2: Director's Notes on Essence */}
      <section
        aria-labelledby="director-heading"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] py-16 sm:py-22"
      >
        <div className="mx-auto w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[430px]">
              <div className="overflow-hidden rounded-2xl bg-[#7A7977] shadow-[0_18px_42px_rgba(31,31,31,0.08)]">
                <Image
                  src="/director-harish-thakur.jpg"
                  alt="Harish Thakur, Managing Director of Harish Sanitation Group"
                  width={496}
                  height={720}
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              </div>
              <div className="mt-4">
                <p className="font-extrabold uppercase tracking-[0.015em] text-base sm:text-lg text-[#1F1F1F]">
                  HARISH THAKUR
                </p>
                <p className="mt-0.5 font-normal text-sm text-[#4A4A4A]">
                  Managing Director &middot; Harish Sanitation Group
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Leadership Note */}
          <ScrollReveal direction="right" delay={120} className="lg:col-span-7">
            <h2
              id="director-heading"
              className="font-extrabold uppercase tracking-[-0.02em] leading-[1.04] text-[2.15rem] min-[375px]:text-[2.45rem] sm:text-[3.1rem] lg:text-[3.4rem] text-[#E2762B]"
            >
              DIRECTOR&apos;S NOTES
              <br />
              ON ESSENCE
            </h2>

            <p className="mt-5 font-extrabold uppercase tracking-[0.015em] leading-snug text-[0.95rem] sm:text-[1.05rem] text-[#1F1F1F]">
              &ldquo;A HOME IS NOT SIMPLY BUILT; IT IS FELT.&rdquo;
            </p>

            <div className="mt-5 space-y-5 font-normal text-[#2B2B2B] text-[15px] sm:text-[16.5px] leading-[1.72]">
              {DIRECTOR_PARAGRAPHS.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Band 3: Partner Ecosystem & Showroom Visit */}
      <section
        aria-labelledby="partners-heading"
        className="w-full bg-[#FFF8EF] px-5 sm:px-[7.3%] py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1240px]">
          <ScrollReveal direction="center">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <h2
                id="partners-heading"
                className="font-extrabold uppercase tracking-[-0.02em] leading-[1.06] text-[1.85rem] sm:text-[2.4rem] lg:text-[2.65rem] text-[#E2762B]"
              >
                WORLD-CLASS PARTNERS UNDER ONE ROOF
              </h2>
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
                className="group rounded-xl bg-white px-4 py-5 flex items-center justify-center shadow-[0_8px_22px_rgba(31,31,31,0.05)] hover:shadow-[0_14px_30px_rgba(226,118,43,0.14)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-full h-11 flex items-center justify-center [&>svg]:max-h-9 [&>svg]:w-auto [&>svg]:max-w-full">
                  <BrandLogo slug={brand.slug} />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#4A4A4A]">
            <p>
              Visit the <strong className="text-[#1F1F1F]">Harish Sanitations</strong>{" "}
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
