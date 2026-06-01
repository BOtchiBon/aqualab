import { cn } from "@/lib/cn";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function PageHero({ title, subtitle, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-l from-primary-deep to-primary pt-32 pb-20 md:pt-40 md:pb-28",
        className
      )}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>
      <div className="container-wide relative">
        <h1 className="text-4xl font-bold text-white md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-white/90">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
