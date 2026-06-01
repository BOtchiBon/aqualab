import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

export const LOGO_URL = "/logo.png";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: { h: 40, maxW: 160 },
  md: { h: 48, maxW: 200 },
  lg: { h: 56, maxW: 240 },
} as const;

export function Logo({ size = "md", className }: LogoProps) {
  const { h, maxW } = sizes[size];

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center shrink-0", className)}
      aria-label={`${siteConfig.name} — الصفحة الرئيسية`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_URL}
        alt={siteConfig.name}
        className="block w-auto object-contain object-center"
        style={{ height: h, maxWidth: maxW }}
        decoding="async"
      />
    </Link>
  );
}
