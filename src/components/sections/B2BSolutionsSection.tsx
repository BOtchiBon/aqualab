import { b2bSolutions } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

export function B2BSolutionsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-wide">
        <SectionHeading
          eyebrow="حلول الأعمال"
          title="شريككم الاستراتيجي في التوريد"
          description="برامج متكاملة للمؤسسات والفنادق والمطاعم والجهات الحكومية."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {b2bSolutions.map((solution, i) => (
            <AnimateOnScroll key={solution.id} delay={i * 0.08}>
              <div
                id={solution.id}
                className="rounded-2xl border border-primary/10 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
              >
                <h3 className="text-xl font-bold text-charcoal">
                  {solution.title}
                </h3>
                <p className="mt-3 text-muted">{solution.description}</p>
                <ul className="mt-4 space-y-2">
                  {solution.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-charcoal"
                    >
                      <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/quote" variant="accent" size="lg">
            اطلب عرض سعر
          </Button>
          <Button href="/quote?segment=government" variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5">
            استشارة للقطاع الحكومي
          </Button>
        </div>
      </div>
    </section>
  );
}
