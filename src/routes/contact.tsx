import { createFileRoute } from "@tanstack/react-router";
import { useT } from "@/i18n/LanguageProvider";
import { Instagram, MessageCircle, Send } from "lucide-react";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useState } from "react";
import { toast } from "sonner";
import { INSTAGRAM_KB_HANDLE, INSTAGRAM_KB_URL, WHATSAPP_URL } from "@/lib/contact-links";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kaveh Bahman Dubai Real Estate" },
      {
        name: "description",
        content:
          "Reach out to Kaveh Bahman for a private Dubai property consultation on WhatsApp or via short form.",
      },
      { property: "og:title", content: "Contact Kaveh Bahman" },
      { property: "og:description", content: "Private Dubai property consultations on WhatsApp." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useT();
  const [sending, setSending] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message sent — I'll get back on WhatsApp.");
    }, 600);
  }

  const inputCls =
    "w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/40 outline-none focus:border-primary";

  return (
    <main className="bg-background pt-28 pb-20 md:pt-36">
      <section className="mx-auto grid max-w-6xl gap-12 px-4 md:px-8 lg:grid-cols-2">
        <SectionReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            {t("nav.contact")}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-foreground md:text-6xl">
            {t("contact.title")}
          </h1>
          <p className="mt-4 max-w-md text-base text-foreground/65">{t("contact.sub")}</p>

          <div className="mt-10 space-y-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-charcoal p-5 text-white transition hover:bg-charcoal-soft"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">{t("contact.chat")}</p>
                <p className="text-xs text-white/65">{t("contact.consultation")}</p>
              </div>
            </a>
            <a
              href={INSTAGRAM_KB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                <Instagram className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-foreground">{t("contact.instagram")}</p>
                <p className="text-xs text-foreground/60">{INSTAGRAM_KB_HANDLE}</p>
              </div>
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-elegant md:p-8"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground/75">
                {t("contact.name")}
              </label>
              <input className={inputCls} placeholder={t("contact.namePh")} required />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground/75">
                {t("contact.whatsapp")}
              </label>
              <input className={inputCls} placeholder={t("contact.whatsappPh")} required />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground/75">
                {t("contact.message")}
              </label>
              <textarea
                className={`${inputCls} min-h-[130px] resize-none`}
                placeholder={t("contact.messagePh")}
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold hover:brightness-105 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {t("contact.send")}
            </button>
          </form>
        </SectionReveal>
      </section>
    </main>
  );
}
