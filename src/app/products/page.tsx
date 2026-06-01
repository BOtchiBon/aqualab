import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/data/products";
import {
  productCategories,
  type ProductCategory,
} from "@/data/categories";
import { ProductsFilter } from "@/components/products/ProductsFilter";

export const metadata: Metadata = {
  title: "المنتجات",
  description:
    "كتالوج منتجات أكوا لاب — منظفات، معقمات، معالجة مياه، ضيافة، وصناعة.",
};

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const validCategory = productCategories.some((c) => c.id === category)
    ? (category as ProductCategory)
    : undefined;

  const filtered = validCategory
    ? products.filter((p) => p.category === validCategory)
    : products;

  return (
    <>
      <PageHero
        title="منتجاتنا"
        subtitle="حلول احترافية للنظافة والتعقيم ومعالجة المياه — للمنزل والمؤسسة."
      />
      <section className="section-padding">
        <div className="container-wide">
          <ProductsFilter activeCategory={validCategory} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.slug} {...product} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted py-12">
              لا توجد منتجات في هذا التصنيف.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
