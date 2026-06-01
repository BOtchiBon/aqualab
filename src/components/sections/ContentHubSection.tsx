import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";

export function ContentHubSection() {
  const articles = getAllInsights().slice(0, 4);

  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionHeading
          eyebrow="مركز المعرفة"
          title="رؤى وخبرات في النظافة ومعالجة المياه"
          description="مقالات متخصصة لبناء الثقة ودعم قراراتكم التشغيلية."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article, i) => (
            <AnimateOnScroll key={article.slug} delay={i * 0.05}>
              <Link
                href={`/insights/${article.slug}`}
                className="group block rounded-2xl border border-primary/10 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-xs font-semibold text-primary">
                  {article.category}
                </span>
                <h3 className="mt-2 text-xl font-bold text-charcoal group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-muted line-clamp-2">
                  {article.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-sm text-muted">
                    <Clock className="h-4 w-4" />
                    {article.readingTime} دقائق قراءة
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    اقرأ المزيد
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/insights" variant="primary">
            جميع المقالات
          </Button>
        </div>
      </div>
    </section>
  );
}
