import type { BrandSlug } from "@/data/brands";
import {
  AOSmithLogo,
  AquiniLogo,
  AstralPipesLogo,
  CromptonLogo,
  GrundfosLogo,
  JasperLogo,
  SystemKanThermLogo,
} from "./PartnerLogos";

export function BrandLogo({ slug }: { slug: BrandSlug }) {
  switch (slug) {
    case "astral":
      return <AstralPipesLogo />;
    case "jasper":
      return <JasperLogo />;
    case "aosmith":
      return <AOSmithLogo />;
    case "grundfos":
      return <GrundfosLogo />;
    case "kantherm":
      return <SystemKanThermLogo />;
    case "aquini":
      return <AquiniLogo />;
    case "crompton":
      return <CromptonLogo />;
  }
}
