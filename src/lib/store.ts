import { siteConfig } from "./site";

export function getStoreUrl(productSlug?: string, customUrl?: string): string {
  if (customUrl) return customUrl;
  const base = siteConfig.storeUrl.replace(/\/$/, "");
  if (productSlug) {
    return `${base}/products/${productSlug}`;
  }
  return base;
}
