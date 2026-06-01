import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function FinalCTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary to-primary-deep">
      <div className="container-wide text-center">
        <SectionHeading
          title="ابدأ شراكتك مع أكوا لاب اليوم"
          description="سواء كنت تبحث عن منتجات منزلية أو حلول مؤسسية متكاملة — فريقنا جاهز لدعمكم."
          light
        />
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/products" variant="secondary" size="lg">
            استكشف المنتجات
          </Button>
          <Button href="/quote" variant="accent" size="lg">
            اطلب عرض سعر
          </Button>
          <Button
            href={siteConfig.storeUrl}
            external
            variant="outline"
            size="lg"
          >
            زيارة المتجر
          </Button>
        </div>
      </div>
    </section>
  );
}
