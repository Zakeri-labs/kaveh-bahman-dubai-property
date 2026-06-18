import { ShieldCheck, GraduationCap, Users, Building2, Wallet } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

export function TrustMarquee() {
  const { t } = useT();
  const items = [
    { icon: ShieldCheck, label: t("trust.years") },
    { icon: GraduationCap, label: t("trust.mba") },
    { icon: Users, label: t("trust.multi") },
    { icon: Building2, label: t("trust.access") },
    { icon: Wallet, label: t("trust.flex") },
  ];
  const doubled = [...items, ...items];
  return (
    <div className="border-y border-white/10 bg-charcoal/95 py-4 text-white/90 overflow-hidden">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap px-6">
        {doubled.map((it, i) => (
          <div key={i} className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em]">
            <it.icon className="h-4 w-4 text-primary" />
            <span>{it.label}</span>
            <span className="text-primary/40">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
