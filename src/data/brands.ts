export interface BrandProduct {
  id: string;
  name: string;
  imageSrc: string;
  description: string;
}

export type BrandSlug =
  | "astral"
  | "jasper"
  | "aosmith"
  | "grundfos"
  | "kantherm"
  | "aquini"
  | "crompton";

export interface BrandDetail {
  slug: BrandSlug;
  name: string;
  tagline: string;
  accentBg: string;
  showcaseImage: string;
  mobileShowcaseImage: string;
  showcaseAlt: string;
  paragraphs: string[];
  products: BrandProduct[];
}

export const BRANDS: BrandDetail[] = [
  {
    slug: "astral",
    name: "Astral Pipes",
    tagline: "Plumbing & Drainage Solutions Since 1996",
    accentBg: "#7E2F34",
    showcaseImage: "/heroes/astral-hero.jpg",
    mobileShowcaseImage: "/heroes/astral-mobile.jpg",
    showcaseAlt: "Astral Pipes architectural plumbing and drainage showcase",
    paragraphs: [
      "Astral Pipes is a leading Indian manufacturer of plumbing and drainage solutions, specializing in high-quality plastic pipes and fittings since 1996. The company offers a diverse range of durable products, including PVC, CPVC, and SWR pipes for water supply and drainage applications.",
      "Committed to quality and innovation, Astral utilizes advanced manufacturing techniques and eco-friendly materials. With a strong presence in India and exports to over 80 countries, Astral Pipes is recognized as a trusted name in the plumbing industry.",
    ],
    products: [
      {
        id: "plumbing-pipes",
        name: "Plumbing Pipes",
        imageSrc: "/products/astral-plumbing-pipes.jpg",
        description:
          "Lead-free, corrosion-resistant CPVC, uPVC, and multi-layer plumbing piping engineered for safe hot and cold potable water distribution across kitchens, bathrooms, and high-rise risers.",
      },
      {
        id: "drainage-solution",
        name: "Drainage Solution",
        imageSrc: "/products/astral-drainage-solution.jpg",
        description:
          "Heavy-duty SWR, underground drainage pipes, acoustic soil-waste stacks, and inspection chambers designed for leak-proof flow, silent operation, and decades of structural durability.",
      },
    ],
  },
  {
    slug: "jasper",
    name: "Jasper",
    tagline: "Infrastructure, Water & Surface Solutions Since 2017",
    accentBg: "#D37A42",
    showcaseImage: "/heroes/jasper-hero.jpg",
    mobileShowcaseImage: "/heroes/jasper-mobile.jpg",
    showcaseAlt: "Jasper architectural water systems and drainage showcase",
    paragraphs: [
      "Founded in 2017, Jasper swiftly emerged as a leader in Central India, renowned for its high-quality manhole covers. Now expanding into tile adhesives, water filtration, and electric water geysers, the brand remains committed to innovation, durability, and customer satisfaction.",
      "With integrity and trust at its core, Jasper is shaping infrastructure solutions while building lasting relationships across key regions. Its relentless focus on quality and excellence drives continuous growth and diversification.",
    ],
    products: [
      {
        id: "tile-adhesive",
        name: "Tile Adhesive & Chemical",
        imageSrc: "/products/jasper-tile-adhesive.jpg",
        description:
          "High-bond polymer-modified tile adhesives, grouts, and waterproofing construction chemicals formulated for zero-slip installation across floors, walls, wet bathrooms, and outdoor terraces.",
      },
      {
        id: "filter",
        name: "Filter",
        imageSrc: "/products/jasper-filter.jpg",
        description:
          "Inline whole-home sediment and water filtration units engineered to trap sand, silt, and suspended impurities before water enters your household plumbing lines and fixtures.",
      },
      {
        id: "manhole-covers",
        name: "Manhole & Recessed Covers",
        imageSrc: "/products/jasper-manhole-covers.jpg",
        description:
          "Precision-molded FRP/composite manhole and tile-infill recessed drain covers delivering high load-bearing strength, corrosion immunity, and seamless aesthetic integration with paved walkways.",
      },
      {
        id: "rainwater-filters",
        name: "Rain Water Harvesting Filters",
        imageSrc: "/products/jasper-rainwater-filters.jpg",
        description:
          "Compact underground rainwater harvesting chambers and multi-stage vortex filters that divert first-flush debris and channel clean harvested rooftop water straight into recharge pits or sumps.",
      },
    ],
  },
  {
    slug: "aosmith",
    name: "A. O. Smith",
    tagline: "Global Water Heating & Purification Innovators",
    accentBg: "#6B282F",
    showcaseImage: "/heroes/aosmith-hero.jpg",
    mobileShowcaseImage: "/heroes/aosmith-mobile.jpg",
    showcaseAlt: "A. O. Smith water heating and purification showcase",
    paragraphs: [
      "A. O. Smith India, a subsidiary of A. O. Smith Corporation, has established a strong reputation since 1995 for high-quality water heaters and purifiers tailored for Indian consumers. Utilizing advanced technology, the company offers energy-efficient electric and gas water heaters, along with water purifiers for safe drinking water.",
      "Committed to sustainability and customer satisfaction, A. O. Smith emphasizes research and development. With a modern manufacturing facility in Pune and a wide distribution network, its innovative solutions are accessible nationwide.",
    ],
    products: [
      {
        id: "heat-pump",
        name: "Heat Pump",
        imageSrc: "/products/aosmith-heat-pump.jpg",
        description:
          "High-efficiency air-to-water heat pump systems that extract ambient heat to deliver abundant hot water across multiple bathrooms while cutting electricity consumption dramatically.",
      },
      {
        id: "water-softener",
        name: "Water Softener",
        imageSrc: "/products/aosmith-water-softener.jpg",
        description:
          "Whole-house ion-exchange water softeners that remove harsh calcium and magnesium hardness minerals, protecting luxury bath fittings, appliances, skin, and hair from scale buildup.",
      },
      {
        id: "water-purifier",
        name: "Water Purifier",
        imageSrc: "/products/aosmith-water-purifier.jpg",
        description:
          "Advanced RO + SCMT + Mineraliser water purifiers built with baby-safe purification stages to deliver pure, mineral-balanced drinking water right at your kitchen counter.",
      },
      {
        id: "electric-geyser",
        name: "Electric Geyser",
        imageSrc: "/products/aosmith-electric-geyser.jpg",
        description:
          "Blue Diamond glass-lined storage water heaters designed for hard-water resilience, rapid heating, thick PUF heat retention, and sleek horizontal or vertical bathroom mounting.",
      },
    ],
  },
  {
    slug: "grundfos",
    name: "Grundfos",
    tagline: "Intelligent Water & Pump Engineering",
    accentBg: "#C20000",
    showcaseImage: "/heroes/grundfos-hero.jpg",
    mobileShowcaseImage: "/heroes/grundfos-mobile.jpg",
    showcaseAlt: "Grundfos pump systems architectural showcase",
    paragraphs: [
      "Grundfos is a global leader in advanced pump solutions and water technology, offering reliable and energy-efficient systems for residential, commercial and industrial applications. Its solutions support everything from everyday water supply and pressure boosting to wastewater management and water treatment.",
      "With a strong focus on innovation, intelligent controls and long-term performance, Grundfos helps improve water movement and management across modern buildings and infrastructure. Through its range of pumping solutions, the brand brings efficiency, reliability and smarter water management to every project.",
    ],
    products: [
      {
        id: "water-supply",
        name: "Water Supply & Distribution",
        imageSrc: "/products/grundfos-water-supply.jpg",
        description:
          "End-to-end domestic water transfer and overhead distribution piping architecture ensuring reliable supply across every floor without pressure drops or stagnation.",
      },
      {
        id: "pump-controls",
        name: "Pump Controls",
        imageSrc: "/products/grundfos-pump-controls.jpg",
        description:
          "Smart electronic pump controllers, dry-run protection panels, and variable-frequency drives that automate pressure regulation while safeguarding motors against power faults.",
      },
      {
        id: "pressure-booster",
        name: "Pressure Booster Pump",
        imageSrc: "/products/grundfos-pressure-booster.jpg",
        description:
          "Whisper-quiet vertical multi-stage pressure booster pumps built in stainless steel to maintain constant, invigorating water pressure across simultaneous rain showers and faucets.",
      },
      {
        id: "circular-pump",
        name: "Circular Pump",
        imageSrc: "/products/grundfos-circular-pump.jpg",
        description:
          "Compact inline wet-rotor hot-water circulators that keep warm water circulating smoothly through return loops so hot water reaches distant taps instantaneously without waste.",
      },
      {
        id: "submersible-pump",
        name: "Submersible Pump",
        imageSrc: "/products/grundfos-submersible-pump.jpg",
        description:
          "Heavy-duty submersible drainage and dewatering pumps built to handle basement sumps, underground water tanks, and wastewater evacuation reliably year-round.",
      },
    ],
  },
  {
    slug: "kantherm",
    name: "KAN-therm",
    tagline: "European Precision Piping & Radiant Systems",
    accentBg: "#5D242B",
    showcaseImage: "/heroes/kantherm-hero.jpg",
    mobileShowcaseImage: "/heroes/kantherm-mobile.jpg",
    showcaseAlt: "System KAN-therm radiant and piping showcase",
    paragraphs: [
      "KAN-therm is an international provider of advanced piping and installation systems, offering reliable solutions for water supply, heating, cooling and fire protection. Its product range combines modern materials, precision engineering and efficient installation technologies for residential, commercial and industrial projects.",
      "From press-fit piping systems and stainless steel manifolds to underfloor heating and intelligent temperature controls, KAN-therm delivers solutions designed for durability, safety and long-term performance. Its integrated systems help create efficient, comfortable and dependable building environments.",
    ],
    products: [
      {
        id: "ss316-pipes",
        name: "SS 316 Pipes and Fittings",
        imageSrc: "/products/kantherm-ss316-pipes.jpg",
        description:
          "Precision-engineered AISI 316L stainless steel press-fit pipes and fittings delivering unmatched hygiene, fire resistance, and ultra-clean mechanical strength for risers and potable water mains.",
      },
      {
        id: "pert-pex",
        name: "PERT (PEX) Piping Systems",
        imageSrc: "/products/kantherm-pert-pex.jpg",
        description:
          "Flexible oxygen-barrier PE-RT and PEX piping loops paired with multi-zone brass or stainless manifolds for silent underfloor heating, radiant cooling, and concealed plumbing networks.",
      },
    ],
  },
  {
    slug: "aquini",
    name: "Aquini",
    tagline: "European Excellence in Bathware Since 1989",
    accentBg: "#8E432C",
    showcaseImage: "/heroes/aquini-hero.jpg",
    mobileShowcaseImage: "/heroes/aquini-mobile.jpg",
    showcaseAlt: "Aquini European Excellence bathware showcase",
    paragraphs: [
      "Founded in 1989, Aqua Plumbings specializes in high-quality faucets, showers, and bathroom accessories, emphasizing design and customer service. Their luxury range, Aquini, merges art and elegance, offering a diverse selection of products designed in Italy that reflect international quality standards.",
      "With styles from classic to modern, Aquini captures the latest trends while ensuring innovation and durability, making it a preferred choice for discerning buyers seeking a sophisticated bathroom experience.",
    ],
    products: [
      {
        id: "shower",
        name: "Shower",
        imageSrc: "/products/aquini-shower.jpg",
        description:
          "Italian-styled overhead rain showers, concealed thermostatic mixers, and multi-flow hand showers crafted for spa-grade water coverage and effortless daily relaxation.",
      },
      {
        id: "faucets",
        name: "Faucets",
        imageSrc: "/products/aquini-faucets.jpg",
        description:
          "Architectural brass basin mixers, tall vessel spouts, and precision ceramic-cartridge faucets engineered for silky-smooth lever control and enduring mirror-like finishes.",
      },
      {
        id: "sanitaryware",
        name: "Sanitaryware",
        imageSrc: "/products/aquini-sanitaryware.jpg",
        description:
          "Sculpted rimless wall-hung water closets, designer washbasins, and sleek concealed cistern plates designed to elevate bathroom hygiene and visual minimalism.",
      },
    ],
  },
  {
    slug: "crompton",
    name: "Crompton",
    tagline: "Trusted Consumer Electricals Since 1937",
    accentBg: "#843437",
    showcaseImage: "/heroes/crompton-hero.jpg",
    mobileShowcaseImage: "/heroes/crompton-mobile.jpg",
    showcaseAlt: "Crompton lighting, ceiling fans, and appliances showcase",
    paragraphs: [
      "Crompton Greaves Consumer Electricals Limited, commonly known as Crompton, is a leading Indian company specializing in consumer electrical products since 1937. It offers a wide range of items, including fans, lighting solutions, pumps, and small appliances, with a strong focus on quality, innovation, and customer satisfaction.",
      "Crompton emphasizes research and development to create energy-efficient products and reduce environmental impact. Its robust distribution network serves millions of customers across India, solidifying its reputation as a trusted brand in the consumer electricals sector.",
    ],
    products: [
      {
        id: "fans",
        name: "Fans",
        imageSrc: "/products/crompton-fans.jpg",
        description:
          "Silent BLDC and designer ceiling fans featuring high air delivery, low power consumption, anti-dust finishes, and integrated ambient LED rings for modern living spaces.",
      },
      {
        id: "lighting",
        name: "Lighting",
        imageSrc: "/products/crompton-lighting.jpg",
        description:
          "Warm architectural recessed downlights, directional track spotlights, and ambient pendant fixtures tuned to layer brightness cleanly across living, dining, and work zones.",
      },
      {
        id: "home-appliances",
        name: "Home Appliances",
        imageSrc: "/products/crompton-home-appliances.jpg",
        description:
          "Dependable everyday kitchen and home appliances built with energy-saving motors, thermal safety cutoffs, and clean contemporary styling for modern households.",
      },
    ],
  },
];

export function getBrandBySlug(slug: string): BrandDetail | undefined {
  return BRANDS.find((brand) => brand.slug === slug);
}
