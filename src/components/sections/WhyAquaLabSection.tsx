import { whyAquaLab } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import {
  Shield,
  Headphones,
  Settings,
  Truck,
  Zap,
  Handshake,
} from "lucide-react";

const iconMap = {
  shield: Shield,
  headphones: Headphones,
  settings: Settings,
  truck: Truck,
  zap: Zap,
  handshake: Handshake,
};

export function WhyAquaLabSection() {
  return (
    <section className="section-padding bg-primary-deep text-white">
      <div className="container-wide">
        <SectionHeading
          eyebrow="لماذا أكوا لاب"
          title="شريككم في التميز التشغيلي"
          description="نقدم أكثر من المنتجات — نقدم خبرة ودعماً وشراكة طويلة الأمد."
          light
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyAquaLab.map((item, i) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap] ?? Shield;
            return (
              <AnimateOnScroll key={item.title} delay={i * 0.05}>
                <div className="glass rounded-2xl p-8 transition-transform hover:-translate-y-1">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-white/80">{item.description}</p>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
