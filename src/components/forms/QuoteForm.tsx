"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { productCategories } from "@/data/categories";

const sectors = [
  "مطاعم ومقاهي",
  "فنادق وضيافة",
  "مستشفيات ورعاية صحية",
  "مصانع وصناعة",
  "تعليم",
  "تجزئة ومجمعات",
  "جهة حكومية",
  "أخرى",
];

type QuoteFormProps = {
  initialSegment?: string | null;
};

export function QuoteForm({ initialSegment }: QuoteFormProps) {
  const searchParams = useSearchParams();
  const segment = searchParams.get("segment") ?? initialSegment;
  const [submitted, setSubmitted] = useState(false);
  const [sector, setSector] = useState(
    segment === "government" ? "جهة حكومية" : ""
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Phase 2: wire to Resend/Formspree API
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-primary/5 p-8 text-center">
        <h3 className="text-xl font-bold text-primary">تم استلام طلبكم</h3>
        <p className="mt-2 text-muted">
          سيتواصل فريق المبيعات معكم خلال يوم عمل واحد.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {segment === "government" && (
        <div className="rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent-deep">
          طلب استشارة للقطاع الحكومي — فريق المشتريات الحكومية سيتولى متابعتكم.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium">
            اسم الشركة / المؤسسة *
          </label>
          <input
            id="company"
            name="company"
            required
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label htmlFor="contact" className="mb-2 block text-sm font-medium">
            اسم المسؤول *
          </label>
          <input
            id="contact"
            name="contact"
            required
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            البريد الإلكتروني *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            رقم الهاتف *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="sector" className="mb-2 block text-sm font-medium">
            القطاع *
          </label>
          <select
            id="sector"
            name="sector"
            required
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">اختر القطاع</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="volume" className="mb-2 block text-sm font-medium">
            الحجم التقديري للطلب
          </label>
          <select
            id="volume"
            name="volume"
            className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">اختر</option>
            <option value="small">صغير (أقل من 5,000 د.ك)</option>
            <option value="medium">متوسط (5,000 - 50,000 د.ك)</option>
            <option value="large">كبير (أكثر من 50,000 د.ك)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          المنتجات / الحلول المطلوبة
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {productCategories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2 rounded-lg border border-primary/10 px-4 py-2 cursor-pointer hover:bg-primary/5"
            >
              <input type="checkbox" name="products" value={cat.id} />
              <span className="text-sm">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium">
          تفاصيل إضافية
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className="w-full rounded-lg border border-primary/20 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder="صف احتياجاتكم، عدد الفروع، أو أي متطلبات خاصة..."
        />
      </div>

      <Button type="submit" variant="accent" size="lg">
        إرسال طلب عرض السعر
      </Button>
    </form>
  );
}
