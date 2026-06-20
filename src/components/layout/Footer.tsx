import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import {
  INSTAGRAM_CHICHOUSE_HANDLE,
  INSTAGRAM_CHICHOUSE_URL,
  INSTAGRAM_KB_HANDLE,
  INSTAGRAM_KB_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/contact-links";
import logo from "@/assets/logo-kb.png";
import portrait from "@/assets/about-portrait.jpg";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-charcoal pt-16 pb-24 text-white/85 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-accent">
              <img src={logo} alt="" className="h-7 w-7 object-contain" />
            </span>
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold text-white">{t("brand.name")}</p>
              <p className="text-xs text-primary">{t("brand.line")}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">{t("footer.desc")}</p>
          <p className="mt-4 max-w-sm text-sm italic text-primary/90">“{t("brand.slogan")}”</p>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("footer.quickLinks")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-primary">
                {t("footer.investmentPaths")}
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary">
                {t("footer.projects")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary">
                {t("nav.about")}
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary">
                {t("footer.process")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                {t("nav.contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("footer.popular")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li>{t("lead.area4")}</li>
            <li>{t("lead.area3")}</li>
            <li>JVC</li>
            <li>{t("footer.bizBay")}</li>
            <li>{t("footer.dubaiHills")}</li>
            <li>{t("lead.area5")}</li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("footer.connect")}
          </h4>
          <p className="text-sm text-white/65">{t("footer.connectDesc")}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-gold"
          >
            <MessageCircle className="h-4 w-4" />
            {t("nav.whatsapp")}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {[
              {
                icon: Instagram,
                href: INSTAGRAM_KB_URL,
                label: "Instagram",
                value: INSTAGRAM_KB_HANDLE,
              },
              {
                icon: Instagram,
                href: INSTAGRAM_CHICHOUSE_URL,
                label: "Instagram",
                value: INSTAGRAM_CHICHOUSE_HANDLE,
              },
              {
                icon: MessageCircle,
                href: WHATSAPP_URL,
                label: "WhatsApp",
                value: WHATSAPP_DISPLAY,
              },
            ].map(({ icon: Icon, href, label, value }) => (
              <a
                key={value}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} ${value}`}
                title={value}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <img
              src={portrait}
              alt="Kaveh Bahman"
              className="h-12 w-12 rounded-full object-cover"
              loading="lazy"
            />
            <div className="text-xs leading-tight">
              <p className="font-semibold text-white">{t("brand.name")}</p>
              <p className="text-white/60">{t("brand.tagline")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/50 md:px-8">
        © {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")}
      </div>
    </footer>
  );
}
