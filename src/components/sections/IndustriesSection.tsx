import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";

export function IndustriesSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-wide">
        <SectionHeading
          eyebrow="القطاعات"
          title="نخدم مختلف القطاعات"
          description="حلول مخصصة تلبي متطلبات كل قطاع وفق أعلى المعايير التنظيمية والتشغيلية."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((industry, i) => (
            <AnimateOnScroll key={industry.slug} delay={i * 0.05}>
              <IndustryCard {...industry} slug={industry.slug} />
            </AnimateOnScroll>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/industries" variant="primary">
            عرض جميع القطاعات
          </Button>
        </div>
      </div>
    </section>
  );
}
