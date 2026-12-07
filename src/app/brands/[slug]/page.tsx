import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TypewriterParagraphs } from "@/components/TypewriterParagraphs";
import { BRANDS, getBrandBySlug } from "@/data/brands";

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ slug: brand.slug }));
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const otherBrands = BRANDS.filter((item) => item.slug !== brand.slug);

  return (
    <main className="min-h-screen bg-[#FFF2E2] text-[#1F1F1F] flex flex-col overflow-x-clip">
      {/* Single Seamless Full-Width & Full-Height Hero Image (Portrait on Mobile, 16:9 on Desktop) */}
      <section
        style={{ backgroundColor: brand.accentBg }}
        className="relative w-full h-[84svh] md:h-screen min-h-[520px] text-white overflow-hidden"
      >
        <Image
          src={brand.mobileShowcaseImage}
          alt={brand.showcaseAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />

        <Image
          src={brand.showcaseImage}
          alt={brand.showcaseAlt}
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />

        {/* Subtle Top Scrim for Header Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 via-black/15 to-transparent z-10"
        />

        {/* Floating Top Bar inside Full-Screen Brand Hero */}
        <header className="absolute top-0 inset-x-0 z-20 mx-auto w-full max-w-[1400px] px-5 sm:px-[5%] pt-5 pb-3 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/95 hover:text-white font-semibold text-sm transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </Link>

          <h1 className="text-center font-extrabold tracking-tight text-xl sm:text-2xl md:text-[1.75rem] text-white drop-shadow-sm">
            {brand.name}
          </h1>

          <div className="flex items-center gap-2.5">
            <Link
              href="/about"
              className="hidden sm:inline-flex rounded-full border border-white/35 bg-black/20 backdrop-blur-sm hover:bg-white/20 px-4 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white text-[#1F1F1F] hover:bg-[#FFF2E2] px-4 py-1.5 text-xs font-bold transition-colors"
            >
              Contact
            </Link>
          </div>
        </header>
      </section>

      {/* Brand Logo & Story Intro Band */}
      <section className="w-full bg-[#FFF2E2] border-b border-[#E2762B]/15 px-5 sm:px-[7.3%] py-10 sm:py-14 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1000px] flex flex-col items-center text-center">
          <ScrollReveal direction="center">
            <div className="inline-flex items-center justify-center rounded-2xl bg-white border border-[#0D3E62]/10 px-7 py-3.5 shadow-sm mb-4 [&>svg]:max-h-[58px] [&>svg]:w-auto">
              <BrandLogo slug={brand.slug} />
            </div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#E2762B]">
              {brand.tagline}
            </p>
          </ScrollReveal>

          <TypewriterParagraphs
            paragraphs={brand.paragraphs}
            startDelay={200}
            totalDurationMs={2800}
            className="mt-6 space-y-4 text-[#2B3744] text-[15px] sm:text-[17px] leading-[1.74] max-w-[820px]"
          />
        </div>
      </section>

      {/* Alternating Catalogue-Style Product Showcase on Brand Warm Cream Background */}
      <section
        id="brand-products"
        className="w-full bg-[#FFF2E2] px-5 sm:px-[7.3%] py-14 sm:py-20 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1160px] space-y-16 sm:space-y-24">
          {brand.products.map((product, idx) => {
            const isTextLeft = idx % 2 === 0;

            return (
              <div
                key={product.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center"
              >
                {/* Text Column (Left on even rows, Right-aligned on odd rows matching reference) */}
                <ScrollReveal
                  direction={isTextLeft ? "left" : "right"}
                  className={`md:col-span-5 flex flex-col ${
                    isTextLeft
                      ? "md:order-1 items-start text-left"
                      : "md:order-2 items-start text-left md:items-end md:text-right"
                  }`}
                >
                  <h2 className="text-[#141414] font-extrabold tracking-[-0.025em] leading-[1.04] text-[2rem] sm:text-[2.6rem] lg:text-[3rem]">
                    {product.name}
                  </h2>

                  <p className="mt-4 max-w-[380px] text-[#3E4348] text-sm sm:text-[15.5px] leading-[1.68]">
                    {product.description}
                  </p>

                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="inline-block border border-[#1F1F1F]/40 hover:border-[#E2762B] hover:bg-[#E2762B] hover:text-white px-7 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1F1F1F] transition-all duration-300"
                    >
                      KNOW MORE
                    </Link>
                  </div>
                </ScrollReveal>

                {/* Product Image Column with Soft Radial Backdrop Halo */}
                <ScrollReveal
                  direction={isTextLeft ? "right" : "left"}
                  delay={100}
                  className={`md:col-span-7 flex items-center justify-center ${
                    isTextLeft ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div className="relative w-full max-w-[560px] flex items-center justify-center">
                    {/* Soft radial spotlight glow matching reference */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.45)_45%,transparent_72%)]"
                    />
                    <div className="relative z-10 w-full aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_22px_50px_rgba(0,0,0,0.16)] border border-white/60">
                      <Image
                        src={product.imageSrc}
                        alt={`${brand.name} — ${product.name}`}
                        fill
                        sizes="(max-width: 768px) 92vw, 44vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Switch to Other Partner Brands */}
      <section className="w-full bg-[#FFF2E2] border-t border-[#E2762B]/15 px-5 sm:px-[7.3%] py-12 sm:py-14">
        <div className="mx-auto w-full max-w-[1200px]">
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#0D3E62] mb-6">
            Explore More Partner Brands
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherBrands.map((other) => (
              <Link
                key={other.slug}
                href={`/brands/${other.slug}`}
                className="group rounded-xl bg-white border border-[#0D3E62]/10 hover:border-[#E2762B] px-4 py-4 flex items-center justify-center h-[84px] shadow-sm hover:-translate-y-0.5 transition-all duration-300 [&>svg]:max-h-[46px] [&>svg]:w-auto [&>svg]:max-w-full"
              >
                <BrandLogo slug={other.slug} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
