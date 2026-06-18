import { Lock, Send } from "lucide-react";
import { useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import bg from "@/assets/lead-bg.jpg";
import { toast } from "sonner";

export function LeadCapture() {
  const { t } = useT();
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Request received — we'll reach out on WhatsApp.");
    }, 700);
  }

  const inputCls =
    "w-full rounded-md border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-primary";
  const labelCls = "mb-1.5 block text-xs font-medium text-white/75";

  return (
    <section id="lead" className="relative isolate overflow-hidden bg-charcoal py-20 text-white md:py-28">
      <div className="absolute inset-0 -z-10">
        <img src={bg} alt="" className="h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/60" />
      </div>

      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <SectionReveal>
          <h2 className="font-serif text-3xl md:text-5xl">{t("lead.title")}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
            {t("lead.sub")}
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <form onSubmit={onSubmit} className="mt-10 grid gap-5 md:grid-cols-3">
            <div>
              <label className={labelCls}>{t("lead.name")}</label>
              <input className={inputCls} placeholder={t("lead.namePh")} required />
            </div>
            <div>
              <label className={labelCls}>{t("lead.whatsapp")}</label>
              <input className={inputCls} placeholder={t("lead.whatsappPh")} required />
            </div>
            <div>
              <label className={labelCls}>{t("lead.budget")}</label>
              <select className={inputCls} defaultValue="" required>
                <option value="" disabled>{t("lead.budgetPh")}</option>
                <option>{t("lead.budget1")}</option>
                <option>{t("lead.budget2")}</option>
                <option>{t("lead.budget3")}</option>
                <option>{t("lead.budget4")}</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>{t("lead.goal")}</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>{t("lead.goalPh")}</option>
                <option>{t("lead.goal1")}</option>
                <option>{t("lead.goal2")}</option>
                <option>{t("lead.goal3")}</option>
                <option>{t("lead.goal4")}</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>{t("lead.area")}</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>{t("lead.areaPh")}</option>
                <option>{t("lead.area1")}</option>
                <option>{t("lead.area2")}</option>
                <option>{t("lead.area3")}</option>
                <option>{t("lead.area4")}</option>
                <option>{t("lead.area5")}</option>
                <option>{t("lead.area6")}</option>
              </select>
            </div>
            <div className="md:row-span-2">
              <label className={labelCls}>{t("lead.message")}</label>
              <textarea className={`${inputCls} min-h-[110px] resize-none`} placeholder={t("lead.messagePh")} />
            </div>
            <div className="md:col-span-2 md:flex md:items-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold transition hover:brightness-105 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {t("lead.submit")}
              </button>
            </div>
          </form>
        </SectionReveal>

        <div className="mt-6 inline-flex items-center gap-2 text-xs text-white/60">
          <Lock className="h-3.5 w-3.5" />
          {t("lead.confidential")}
        </div>
      </div>
    </section>
  );
}
