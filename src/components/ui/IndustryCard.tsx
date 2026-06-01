import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";

type IndustryCardProps = {
  name: string;
  description: string;
  image: string;
  slug?: string;
  className?: string;
};

export function IndustryCard({
  name,
  description,
  image,
  slug,
  className,
}: IndustryCardProps) {
  const content = (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
      </div>
      <div className="absolute bottom-0 right-0 left-0 p-6 text-white">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="mt-2 text-sm text-white/80 line-clamp-2">{description}</p>
        {slug && (
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-200 opacity-0 transition-opacity group-hover:opacity-100">
            اعرف المزيد
            <ArrowLeft className="h-4 w-4" />
          </span>
        )}
      </div>
    </div>
  );

  if (slug) {
    return <Link href={`/solutions#${slug}`}>{content}</Link>;
  }

  return content;
}
