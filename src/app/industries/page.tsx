import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "القطاعات",
  description: "القطاعات التي نخدمها — مطاعم، فنادق، مستشفيات، مصانع، وجهات حكومية.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="القطاعات التي نخدمها"
        subtitle="حلول مخصصة لكل قطاع وفق أعلى المعايير التنظيمية والتشغيلية."
      />
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <AnimateOnScroll key={industry.slug} delay={i * 0.05}>
                <IndustryCard {...industry} slug={industry.slug} />
              </AnimateOnScroll>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/quote" variant="accent" size="lg">
              اطلب حلولاً لمؤسستك
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
