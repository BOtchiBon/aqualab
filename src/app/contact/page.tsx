import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع فريق أكوا لاب — هاتف، بريد إلكتروني، واتساب، أو نموذج الاتصال.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="تواصل معنا"
        subtitle="فريقنا جاهز للإجابة على استفساراتكم ودعم احتياجاتكم."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-charcoal mb-8">
                معلومات التواصل
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal">الهاتف</p>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="text-muted hover:text-primary"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal">البريد الإلكتروني</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-muted hover:text-primary"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal">واتساب</p>
                    <Button
                      href={getWhatsAppUrl()}
                      external
                      variant="ghost"
                      className="p-0 h-auto text-muted hover:text-primary"
                    >
                      تواصل عبر واتساب
                    </Button>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal">العنوان</p>
                    <p className="text-muted">{siteConfig.address}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 overflow-hidden rounded-2xl">
                <iframe
                  src={siteConfig.mapsEmbedUrl}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقع أكوا لاب"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-charcoal mb-6">
                أرسل رسالة
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
