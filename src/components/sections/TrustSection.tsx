import { trustMetrics } from "@/data/metrics";
import { MetricCounter } from "@/components/ui/MetricCounter";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function TrustSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-wide">
        <AnimateOnScroll>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
            {trustMetrics.map((metric) => (
              <MetricCounter
                key={metric.label}
                value={metric.value}
                suffix={metric.suffix}
                label={metric.label}
              />
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
