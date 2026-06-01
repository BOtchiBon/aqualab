import { ShoppingBag } from "lucide-react";
import { Button } from "./Button";
import { getStoreUrl } from "@/lib/store";

type StoreButtonProps = {
  productSlug?: string;
  customUrl?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function StoreButton({
  productSlug,
  customUrl,
  size = "md",
  className,
}: StoreButtonProps) {
  const url = getStoreUrl(productSlug, customUrl);

  return (
    <Button
      href={url}
      external
      variant="accent"
      size={size}
      className={className}
    >
      <ShoppingBag className="h-5 w-5" />
      اشترِ من المتجر
    </Button>
  );
}
