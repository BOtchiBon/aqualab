import Image from "next/image";
import Link from "next/link";
import { productCategories } from "@/data/categories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export function ProductsSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionHeading
          eyebrow="المنتجات"
          title="حلول احترافية لكل احتياج"
          description="من المنظفات المنزلية إلى أنظمة معالجة المياه الصناعية — منتجات مصممة للأداء والموثوقية."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((cat, i) => (
            <AnimateOnScroll key={cat.id} delay={i * 0.05}>
              <Link
                href={`/products?category=${cat.id}`}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-charcoal/20" />
                </div>
                <div className="absolute bottom-0 right-0 left-0 p-6 text-white">
                  <h3 className="text-xl font-bold">{cat.name}</h3>
                  <p className="mt-2 text-sm text-white/80">{cat.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white/90">
                    استكشف
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/products" variant="primary">
            عرض جميع المنتجات
          </Button>
        </div>
      </div>
    </section>
  );
}
