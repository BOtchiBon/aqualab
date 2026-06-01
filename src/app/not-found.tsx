import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-charcoal">الصفحة غير موجودة</h2>
      <p className="mt-2 text-muted">عذراً، لم نتمكن من العثور على الصفحة المطلوبة.</p>
      <Button href="/" variant="primary" className="mt-8">
        العودة للرئيسية
      </Button>
    </div>
  );
}
