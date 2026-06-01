"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const heroImages = [
  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        {heroImages.map((src, i) => (
          <div key={src} className="relative overflow-hidden">
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              priority={i < 2}
              sizes="50vw"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-l from-primary-deep/95 via-primary/90 to-primary-deep/85" />

      <div className="container-wide relative flex min-h-screen flex-col justify-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm font-medium text-white/90">
            الكويت · السعودية · دول الخليج
          </span>
          <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            حلول متكاملة للنظافة والتعقيم ومعالجة المياه
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/90 md:text-xl">
            نساعد المؤسسات والأفراد على تحقيق أعلى معايير النظافة والسلامة
            والجودة من خلال منتجات وحلول احترافية مصممة لتلبية احتياجات مختلف
            القطاعات.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/products" variant="secondary" size="lg">
              استكشف المنتجات
            </Button>
            <Button href="/quote" variant="accent" size="lg">
              اطلب عرض سعر
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            "معامل وبحوث",
            "معالجة مياه",
            "قطاع الضيافة",
            "تنظيف صناعي",
          ].map((label) => (
            <div key={label} className="glass rounded-xl px-4 py-3 text-center">
              <span className="text-sm font-medium text-white">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
