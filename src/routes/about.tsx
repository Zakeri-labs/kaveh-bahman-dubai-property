import { createFileRoute } from "@tanstack/react-router";
import { useT } from "@/i18n/LanguageProvider";
import portrait from "@/assets/about-portrait.jpg";
import { Check, MessageCircle } from "lucide-react";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { WHATSAPP_URL } from "@/lib/contact-links";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Kaveh Bahman — Dubai Real Estate Advisor" },
      {
        name: "description",
        content:
          "Persian-speaking Dubai property advisor — 14Y contract expertise, MBA Finance, multilingual advisory.",
      },
      { property: "og:title", content: "About Kaveh Bahman" },
      {
        property: "og:description",
        content: "Finance-trained, multilingual Dubai real estate advisor.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useT();
  return (
    <main className="bg-background pt-28 pb-20 md:pt-36">
      <section className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            {t("nav.about")}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-foreground md:text-6xl">
            {t("about.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-foreground/65">{t("about.sub")}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-elegant">
              <img
                src={portrait}
                alt="Kaveh Bahman portrait"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1} className="lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-foreground/85">
              {t("about.bio1")}
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/70">{t("about.bio2")}</p>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {t("about.languages")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Persian / فارسی", "English", "العربية"].map((l) => (
                  <span
                    key={l}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-xs"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-serif text-xl text-foreground">{t("about.philosophyTitle")}</h2>
                <ul className="mt-4 space-y-3 text-sm text-foreground/75">
                  {[t("about.philosophy1"), t("about.philosophy2"), t("about.philosophy3")].map(
                    (p) => (
                      <li key={p} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{p}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div>
                <h2 className="font-serif text-xl text-foreground">{t("about.focusTitle")}</h2>
                <ul className="mt-4 space-y-3 text-sm text-foreground/75">
                  {[t("about.f1"), t("about.f2"), t("about.f3"), t("about.f4")].map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold"
            >
              <MessageCircle className="h-4 w-4" />
              {t("nav.whatsapp")}
            </a>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
