import Image from "next/image";
import { whoWeArePillars } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import { FlaskConical, Award, Lightbulb, Globe } from "lucide-react";

const icons = [FlaskConical, Award, Lightbulb, Globe];

export function WhoWeAreSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateOnScroll direction="right">
            <SectionHeading
              eyebrow="من نحن"
              title="خبرة تقنية وقدرات توزيع إقليمية"
              description="أكوا لاب ليست مجرد مورد منتجات — بل شريك استراتيجي يقدم حلولاً متكاملة مدعومة بالعلم والخبرة الميدانية."
              align="start"
            />
            <div className="space-y-6">
              {whoWeArePillars.map((pillar, i) => {
                const Icon = icons[i];
                return (
                  <div key={pillar.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-charcoal">{pillar.title}</h3>
                      <p className="mt-1 text-muted">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button href="/about" variant="primary" className="mt-8">
              اعرف المزيد عنا
            </Button>
          </AnimateOnScroll>

          <AnimateOnScroll direction="left" delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/about.png"
                alt="منشأة معالجة مياه وتعقيم — أكوا لاب"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-primary-deep/20 to-transparent" />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
