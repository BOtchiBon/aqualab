import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { getCategoryName, type ProductCategory } from "@/data/categories";

type ProductCardProps = {
  slug: string;
  nameAr: string;
  shortDescriptionAr: string;
  image: string;
  category: ProductCategory;
  className?: string;
};

export function ProductCard({
  slug,
  nameAr,
  shortDescriptionAr,
  image,
  category,
  className,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl border border-primary/5",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <Image
          src={image}
          alt={nameAr}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <span className="absolute top-4 right-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-white">
          {getCategoryName(category)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-charcoal group-hover:text-primary transition-colors">
          {nameAr}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted line-clamp-2">
          {shortDescriptionAr}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          عرض التفاصيل
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
