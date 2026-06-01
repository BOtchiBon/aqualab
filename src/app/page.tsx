import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { WhyAquaLabSection } from "@/components/sections/WhyAquaLabSection";
import { B2BSolutionsSection } from "@/components/sections/B2BSolutionsSection";
import { ContentHubSection } from "@/components/sections/ContentHubSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <WhoWeAreSection />
      <IndustriesSection />
      <ProductsSection />
      <WhyAquaLabSection />
      <B2BSolutionsSection />
      <ContentHubSection />
      <FinalCTASection />
    </>
  );
}
