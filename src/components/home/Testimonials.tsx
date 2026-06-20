import { Star, Quote, MessageCircle } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { WHATSAPP_URL } from "@/lib/contact-links";

export function Testimonials() {
  const { t } = useT();
  const items = [t("testimonials.t1"), t("testimonials.t2"), t("testimonials.t3")];
  return (
    <section id="testimonials" className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionReveal className="text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-5xl">
            {t("testimonials.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-foreground/60 md:text-base">
            {t("testimonials.sub")}
          </p>
        </SectionReveal>
        <div className="mt-12 -mx-4 flex snap-scroll gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:px-0">
          {items.map((q, i) => (
            <SectionReveal
              key={i}
              delay={i * 0.08}
              className="snap-item w-[82%] shrink-0 md:w-auto"
            >
              <article className="relative h-full rounded-xl bg-card p-8 text-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.18)]">
                <Quote className="mx-auto h-6 w-6 text-primary/60" />
                <p className="mt-5 font-serif text-lg italic leading-relaxed text-foreground/85">
                  “{q}”
                </p>
                <div className="mt-6 flex justify-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
        <SectionReveal className="mt-10 flex justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            {t("testimonials.cta")}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
