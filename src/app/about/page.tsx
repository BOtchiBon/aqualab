import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { aboutContent } from "@/content/ar/about";
import { Award } from "lucide-react";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرف على أكوا لاب — رؤيتنا ورسالتنا وقيمنا وشبكة التوزيع في الكويت والسعودية ودول الخليج.",
};

export default function AboutPage() {
  const { hero, intro, vision, mission, values, quality, partners, distribution, team } =
    aboutContent;

  return (
    <>
      <PageHero title={hero.title} subtitle={hero.subtitle} />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll>
              <h2 className="text-3xl font-bold text-charcoal">{intro.title}</h2>
              {intro.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className="mt-4 text-lg text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.2}>
              <div className="relative aspect-video overflow-hidden rounded-3xl">
                <Image
                  src="/about.png"
                  alt="أكوا لاب"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-wide grid gap-12 md:grid-cols-2">
          <AnimateOnScroll>
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary">{vision.title}</h2>
              <p className="mt-4 text-muted leading-relaxed">{vision.text}</p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary">{mission.title}</h2>
              <p className="mt-4 text-muted leading-relaxed">{mission.text}</p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <SectionHeading title="قيمنا" description="المبادئ التي توجه كل ما نقوم به." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 0.05}>
                <div className="rounded-2xl border border-primary/10 p-6">
                  <h3 className="text-lg font-bold text-charcoal">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-deep text-white">
        <div className="container-wide">
          <SectionHeading
            title={quality.title}
            description={quality.description}
            light
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {quality.certifications.map((cert) => (
              <li key={cert} className="flex items-center gap-3 glass rounded-xl p-4">
                <Award className="h-6 w-6 shrink-0" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <SectionHeading
            title={partners.title}
            description={partners.description}
          />
          <div className="flex flex-wrap justify-center gap-8 opacity-60">
            {["شريك عالمي أ", "شريك عالمي ب", "موزع معتمد", "مختبر معتمد"].map(
              (name) => (
                <div
                  key={name}
                  className="flex h-20 w-40 items-center justify-center rounded-xl bg-surface text-sm font-medium text-muted"
                >
                  {name}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-wide">
          <SectionHeading
            title={distribution.title}
            description={distribution.description}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {distribution.regions.map((region, i) => (
              <AnimateOnScroll key={region.name} delay={i * 0.1}>
                <div className="rounded-2xl bg-white p-8 shadow-sm">
                  <h3 className="text-xl font-bold text-primary">{region.name}</h3>
                  <p className="mt-2 text-muted">{region.detail}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <SectionHeading title={team.title} description={team.description} />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.members.map((member, i) => (
              <AnimateOnScroll key={member.name} delay={i * 0.05}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-charcoal">{member.name}</h3>
                  <p className="text-sm font-medium text-primary">{member.role}</p>
                  <p className="mt-2 text-sm text-muted">{member.bio}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
