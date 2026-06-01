"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { productCategories, type ProductCategory } from "@/data/categories";
import { cn } from "@/lib/cn";

type ProductsFilterProps = {
  activeCategory?: ProductCategory;
};

export function ProductsFilter({ activeCategory }: ProductsFilterProps) {
  const pathname = usePathname();

  const links = [
    { id: undefined as ProductCategory | undefined, name: "الكل" },
    ...productCategories.map((c) => ({ id: c.id, name: c.name })),
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {links.map((link) => {
        const href = link.id ? `${pathname}?category=${link.id}` : pathname;
        const isActive = activeCategory === link.id || (!activeCategory && !link.id);

        return (
          <Link
            key={link.name}
            href={href}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-white"
                : "bg-surface text-charcoal hover:bg-primary/10"
            )}
          >
            {link.name}
          </Link>
        );
      })}
    </div>
  );
}
