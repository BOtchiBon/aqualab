import { siteConfig } from "./site";

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ||
      "مرحباً، أود الاستفسار عن حلول أكوا لاب للنظافة ومعالجة المياه."
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
