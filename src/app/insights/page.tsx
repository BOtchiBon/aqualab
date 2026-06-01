import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { getAllInsights } from "@/lib/insights";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "مركز المعرفة",
  description:
    "مقالات وخبرات في النظافة والتعقيم ومعالجة المياه للمؤسسات والقطاعات المختلفة.",
};

export default function InsightsPage() {
  const articles = getAllInsights();

  return (
    <>
      <PageHero
        title="مركز المعرفة"
        subtitle="رؤى متخصصة لدعم قراراتكم التشغيلية وبناء ثقافة النظافة والسلامة."
      />
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-2">
            {articles.map((article, i) => (
              <AnimateOnScroll key={article.slug} delay={i * 0.05}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group block rounded-2xl border border-primary/10 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span className="font-semibold text-primary">
                      {article.category}
                    </span>
                    <time dateTime={article.date}>
                      {new Date(article.date).toLocaleDateString("ar-KW", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-charcoal group-hover:text-primary transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-muted line-clamp-3">
                    {article.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm text-muted">
                      <Clock className="h-4 w-4" />
                      {article.readingTime} دقائق
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      اقرأ المقال
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
