import { ShieldCheck, GraduationCap, MessageSquare, Handshake, MessageCircle } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { WHATSAPP_URL } from "@/lib/contact-links";
import portrait from "@/assets/advisor-portrait.jpg";

export function AdvisorAuthority() {
  const { t } = useT();
  const stats = [
    { icon: ShieldCheck, title: t("advisor.s1Title"), desc: t("advisor.s1Desc") },
    { icon: GraduationCap, title: t("advisor.s2Title"), desc: t("advisor.s2Desc") },
    { icon: MessageSquare, title: t("advisor.s3Title"), desc: t("advisor.s3Desc") },
    { icon: Handshake, title: t("advisor.s4Title"), desc: t("advisor.s4Desc") },
  ];
  return (
    <section className="bg-charcoal py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        <SectionReveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl shadow-elegant">
            <img
              src={portrait}
              alt="Kaveh Bahman, Dubai real estate advisor"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/80 to-transparent" />
            <p className="absolute bottom-4 start-5 font-serif text-2xl italic text-primary">
              K. Bahman
            </p>
          </div>
        </SectionReveal>
        <SectionReveal className="lg:col-span-7" delay={0.1}>
          <h2 className="font-serif text-3xl leading-tight md:text-5xl">
            {t("advisor.title1")} <br />
            <span className="gradient-gold-text">{t("advisor.title2")}</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
            {t("advisor.intro")}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-base text-white">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            {t("advisor.speak")}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
