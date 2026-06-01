import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { getCategoryName } from "@/data/categories";
import { PageHero } from "@/components/ui/PageHero";
import { StoreButton } from "@/components/ui/StoreButton";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "منتج غير موجود" };
  return {
    title: product.nameAr,
    description: product.shortDescriptionAr,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero title={product.nameAr} subtitle={product.shortDescriptionAr} />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface">
              <Image
                src={product.image}
                alt={product.nameAr}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <span className="rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                {getCategoryName(product.category)}
              </span>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                {product.descriptionAr}
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-charcoal">المواصفات</h3>
                <ul className="mt-3 space-y-2">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-muted">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-charcoal">مجالات الاستخدام</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="rounded-lg bg-surface px-3 py-1 text-sm text-charcoal"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <StoreButton
                  productSlug={product.slug}
                  customUrl={product.externalStoreUrl}
                  size="lg"
                />
                <Button href="/quote" variant="primary" size="lg">
                  طلب عرض سعر (B2B)
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted">
                للمؤسسات والعقود السنوية — تواصل مع فريق المبيعات للحصول على
                تسعير مخصص.
              </p>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-bold text-charcoal mb-8">
                منتجات ذات صلة
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.slug} {...p} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              <ArrowRight className="h-4 w-4" />
              العودة إلى المنتجات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
