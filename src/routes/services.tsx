import { createFileRoute } from "@tanstack/react-router";
import { useT } from "@/i18n/LanguageProvider";
import {
  Building,
  Home,
  Scale,
  LineChart,
  FileText,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { WHATSAPP_URL } from "@/lib/contact-links";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Kaveh Bahman Dubai Real Estate" },
      {
        name: "description",
        content:
          "Off-plan advisory, ready property sourcing, payment plan comparison, investment consultation, and Dubai project catalogs.",
      },
      { property: "og:title", content: "Dubai Real Estate Services" },
      {
        property: "og:description",
        content: "Focused Dubai property advisory for buyers seeking clarity and long-term value.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useT();
  const services = [
    { icon: Building, title: t("services.s1Title"), desc: t("services.s1Desc") },
    { icon: Home, title: t("services.s2Title"), desc: t("services.s2Desc") },
    { icon: Scale, title: t("services.s3Title"), desc: t("services.s3Desc") },
    { icon: LineChart, title: t("services.s4Title"), desc: t("services.s4Desc") },
    { icon: FileText, title: t("services.s5Title"), desc: t("services.s5Desc") },
  ];
  return (
    <main className="bg-background pt-28 pb-20 md:pt-36">
      <section className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            {t("nav.services")}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-foreground md:text-6xl">
            {t("services.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-foreground/65">{t("services.sub")}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.05}>
              <article className="group h-full rounded-2xl border border-border bg-card p-7 transition hover:border-primary hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{s.desc}</p>
                <a
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground/80"
                  style={{ color: "var(--gold)" }}
                >
                  {t("nav.contact")}
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </a>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="mt-14 flex justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold"
          >
            <MessageCircle className="h-4 w-4" />
            {t("nav.whatsapp")}
          </a>
        </SectionReveal>
      </section>
    </main>
  );
}
