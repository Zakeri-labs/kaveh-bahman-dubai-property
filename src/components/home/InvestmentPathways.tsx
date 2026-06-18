import { Building, Home, CalendarClock, Compass, ArrowRight } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function InvestmentPathways() {
  const { t } = useT();
  const cards = [
    { icon: Building, title: t("pathways.card1Title"), desc: t("pathways.card1Desc"), cta: t("pathways.card1Cta") },
    { icon: Home, title: t("pathways.card2Title"), desc: t("pathways.card2Desc"), cta: t("pathways.card2Cta") },
    { icon: CalendarClock, title: t("pathways.card3Title"), desc: t("pathways.card3Desc"), cta: t("pathways.card3Cta") },
  ];
  return (
    <section className="bg-charcoal py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionReveal className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            {t("pathways.eyebrow")}
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl">{t("pathways.title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
            {t("pathways.sub")}
          </p>
        </SectionReveal>

        <div className="mt-12 -mx-4 flex snap-scroll gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {cards.map((c, i) => (
            <SectionReveal
              key={c.title}
              delay={i * 0.08}
              className="snap-item w-[82%] shrink-0 md:w-auto"
            >
              <article className="group h-full rounded-2xl border border-white/10 bg-charcoal-soft p-7 transition hover:border-primary/60 hover:bg-white/5">
                <div className="grid h-14 w-14 place-items-center rounded-full border-2 border-primary/40 text-primary">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{c.desc}</p>
                <a
                  href="#featured"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
                >
                  {c.cta}
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </a>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="mt-10 flex justify-center">
          <a
            href="#lead"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
          >
            <Compass className="h-4 w-4" />
            {t("pathways.findCta")}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
