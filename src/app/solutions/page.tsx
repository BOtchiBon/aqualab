import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { b2bSolutions } from "@/data/solutions";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "حلول الأعمال",
  description:
    "حلول B2B متكاملة — توريد مؤسسي، برامج نظافة، استشارات فنية، وتصنيع خاص.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="حلول الأعمال"
        subtitle="شريككم الاستراتيجي في التوريد والبرامج المتكاملة للمؤسسات."
      />

      <section className="section-padding">
        <div className="container-wide space-y-8">
          {b2bSolutions.map((solution, i) => (
            <AnimateOnScroll key={solution.id} delay={i * 0.05}>
              <div
                id={solution.id}
                className="rounded-3xl border border-primary/10 bg-white p-8 md:p-12 shadow-sm"
              >
                <span className="text-sm font-semibold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-charcoal md:text-3xl">
                  {solution.title}
                </h2>
                <p className="mt-4 max-w-3xl text-lg text-muted">
                  {solution.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {solution.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 rounded-lg bg-surface px-4 py-3 text-sm"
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

        <div className="container-wide mt-16 flex flex-wrap justify-center gap-4">
          <Button href="/quote" variant="accent" size="lg">
            اطلب عرض سعر
          </Button>
          <Button
            href="/quote?segment=government"
            variant="primary"
            size="lg"
          >
            استشارة للقطاع الحكومي
          </Button>
        </div>
      </section>
    </>
  );
}
