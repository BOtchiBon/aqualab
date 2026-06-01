import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowRight } from "lucide-react";
import {
  getInsightBySlug,
  getAllInsightSlugs,
} from "@/lib/insights";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "مقال غير موجود" };
  return {
    title: article.title,
    description: article.description,
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <ArticleJsonLd
        title={article.title}
        description={article.description}
        date={article.date}
        slug={article.slug}
      />
      <PageHero title={article.title} subtitle={article.description} />

      <article className="section-padding">
        <div className="container-wide max-w-3xl">
          <div className="mb-8 flex flex-wrap gap-4 text-sm text-muted">
            <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
              {article.category}
            </span>
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString("ar-KW", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>{article.readingTime} دقائق قراءة</span>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-charcoal prose-p:text-muted prose-strong:text-charcoal prose-li:text-muted">
            <MDXRemote source={article.content} />
          </div>

          <div className="mt-12 pt-8 border-t border-primary/10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            >
              <ArrowRight className="h-4 w-4" />
              العودة إلى مركز المعرفة
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
