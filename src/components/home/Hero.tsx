import { MessageCircle, ArrowRight } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { WHATSAPP_URL } from "@/lib/contact-links";
import heroImg from "@/assets/hero-dubai.jpg";
import heroMobileImg from "@/assets/hero-duba-mobile.jpg";
import { ShieldCheck, GraduationCap, Users, Building2 } from "lucide-react";

export function Hero() {
  const { t, dir } = useT();
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroMobileImg}
          alt="Dubai real estate advisor portrait"
          className="h-full w-full object-cover md:hidden"
          style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }}
          fetchPriority="high"
        />
        <img
          src={heroImg}
          alt="Dubai skyline at sunset"
          className="hidden h-full w-full object-cover md:block"
          style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }}
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              dir === "rtl"
                ? "linear-gradient(270deg, rgba(15,18,28,0.92) 0%, rgba(15,18,28,0.65) 45%, rgba(15,18,28,0.15) 100%)"
                : "linear-gradient(90deg, rgba(15,18,28,0.92) 0%, rgba(15,18,28,0.65) 45%, rgba(15,18,28,0.15) 100%)",
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              dir === "rtl"
                ? "linear-gradient(270deg, rgba(15,18,28,0.86) 0%, rgba(15,18,28,0.72) 32%, rgba(15,18,28,0.18) 58%, rgba(15,18,28,0) 100%)"
                : "linear-gradient(90deg, rgba(15,18,28,0.86) 0%, rgba(15,18,28,0.72) 32%, rgba(15,18,28,0.18) 58%, rgba(15,18,28,0) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/40" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-4 pt-32 pb-16 md:justify-center md:px-8 md:pt-32">
        <div className="max-w-[13.5rem] text-start sm:max-w-[16rem] md:max-w-2xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            {t("hero.eyebrow")}
          </p>
          <h1 className="font-serif text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-[68px]">
            {t("hero.title1")}
            <br />
            <span className="gradient-gold-text">{t("hero.title2")}</span>
          </h1>
          <p className="mt-6 max-w-[12.5rem] text-base leading-relaxed text-white/80 sm:max-w-[14rem] md:max-w-xl md:text-lg">
            {t("hero.sub")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              {t("hero.ctaPrimary")}
            </a>
            <a
              href="#featured"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              {t("hero.ctaSecondary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </a>
          </div>

          {/* Trust row inline (desktop) */}
          <div className="mt-12 hidden flex-wrap gap-x-10 gap-y-4 md:flex">
            {[
              { icon: ShieldCheck, label: t("trust.years") },
              { icon: GraduationCap, label: t("trust.mba") },
              { icon: Users, label: t("trust.multi") },
              { icon: Building2, label: t("trust.access") },
            ].map((it) => (
              <div key={it.label} className="flex items-center gap-2.5 text-xs text-white/85">
                <it.icon className="h-5 w-5 text-primary" />
                <span className="leading-tight">{it.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
