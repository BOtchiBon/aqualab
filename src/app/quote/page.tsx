import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "طلب عرض سعر",
  description: "اطلب عرض سعر مخصص لحلول النظافة ومعالجة المياه لمؤسستك.",
};

type Props = {
  searchParams: Promise<{ segment?: string }>;
};

export default async function QuotePage({ searchParams }: Props) {
  const { segment } = await searchParams;

  return (
    <>
      <PageHero
        title="اطلب عرض سعر"
        subtitle="املأ النموذج وسيتواصل معك فريق المبيعات خلال يوم عمل واحد."
      />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-surface" />}>
            <QuoteForm initialSegment={segment} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
