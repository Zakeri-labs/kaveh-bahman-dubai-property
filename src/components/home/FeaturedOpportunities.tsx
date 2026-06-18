import { ArrowRight, FileText } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import jvc from "@/assets/project-jvc.jpg";
import creek from "@/assets/project-creek.jpg";
import islands from "@/assets/project-islands.jpg";
import binghatti from "@/assets/project-binghatti.jpg";
import danube from "@/assets/project-danube.jpg";
import { ShieldCheck, GraduationCap, Users, Building2 } from "lucide-react";

export function FeaturedOpportunities() {
  const { t } = useT();
  const projects = [
    { img: jvc, tag: t("featured.p1Tag"), title: t("featured.p1Title"), desc: t("featured.p1Desc"), plan: t("featured.paymentPlan") },
    { img: creek, tag: t("featured.p2Tag"), title: t("featured.p2Title"), desc: t("featured.p2Desc"), plan: t("featured.paymentPlan") },
    { img: islands, tag: t("featured.p3Tag"), title: t("featured.p3Title"), desc: t("featured.p3Desc"), plan: t("featured.paymentPlan") },
    { img: binghatti, tag: t("featured.p4Tag"), title: t("featured.p4Title"), desc: t("featured.p4Desc"), plan: t("featured.paymentPlan") },
    { img: danube, tag: t("featured.p5Tag"), title: t("featured.p5Title"), desc: t("featured.p5Desc"), plan: t("featured.flexiblePlan") },
  ];

  return (
    <section id="featured" className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionReveal className="text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-5xl">
            {t("featured.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-foreground/65 md:text-base">
            {t("featured.sub")}
          </p>
        </SectionReveal>

        <div className="mt-12 -mx-4 flex snap-scroll gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:px-0 lg:grid-cols-5">
          {projects.map((p, i) => (
            <SectionReveal
              key={p.title}
              delay={i * 0.05}
              className="snap-item w-[78%] shrink-0 md:w-auto"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute start-3 top-3 rounded-md bg-charcoal/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-2 inline-block w-fit rounded-md bg-primary/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/80">
                    {p.plan}
                  </span>
                  <h3 className="font-serif text-lg leading-snug text-foreground">{p.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-foreground/65">{p.desc}</p>
                  <a
                    href="#lead"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground/90 hover:gap-2.5 transition-all"
                    style={{ color: "var(--gold)" }}
                  >
                    {t("featured.viewDetails")}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </a>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        {/* Mini trust row + CTA */}
        <SectionReveal className="mt-10 flex flex-col items-stretch gap-4 rounded-2xl border border-border bg-background px-5 py-4 md:flex-row md:items-center md:gap-8 md:px-8">
          {[
            { icon: ShieldCheck, label: t("trust.years") },
            { icon: GraduationCap, label: t("trust.mba") },
            { icon: Users, label: t("trust.multi") },
            { icon: Building2, label: t("trust.access") },
          ].map((it) => (
            <div key={it.label} className="flex items-center gap-2 text-xs text-foreground/75">
              <it.icon className="h-5 w-5 text-primary" />
              <span>{it.label}</span>
            </div>
          ))}
          <a
            href="#lead"
            className="ms-auto inline-flex items-center justify-center gap-2 rounded-md bg-charcoal px-5 py-2.5 text-xs font-semibold text-white hover:bg-charcoal-soft transition"
          >
            <FileText className="h-4 w-4" />
            {t("featured.catalog")}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
