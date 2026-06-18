import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import logo from "@/assets/logo-kb.png";

export function Header() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services") },
    { to: "/#testimonials", label: t("nav.testimonials") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const isTransparent = !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent"
            : "bg-charcoal/85 backdrop-blur-xl shadow-[0_6px_30px_-12px_rgba(0,0,0,0.4)]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-accent shadow-gold">
              <img src={logo} alt="" className="h-7 w-7 object-contain" />
            </span>
            <span className="hidden flex-col leading-tight md:flex">
              <span className="font-serif text-base font-semibold text-white">
                {t("brand.name")}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary/90">
                {t("brand.line")}
              </span>
            </span>
            {/* Mobile name */}
            <span className="flex flex-col leading-tight md:hidden">
              <span className="font-serif text-sm font-semibold text-white">
                {t("brand.name")}
              </span>
              <span className="text-[10px] text-primary/90">{t("brand.tagline")}</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm font-medium text-white/85 transition hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageSwitcher tone="dark" />
            </div>
            <a
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-gold transition hover:brightness-105 md:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              {t("nav.whatsapp")}
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 end-0 flex w-[82%] max-w-sm flex-col bg-charcoal text-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "rtl:-translate-x-full ltr:translate-x-full"
          }`}
          style={{ transform: mobileOpen ? "translateX(0)" : undefined }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <span className="font-serif text-lg">{t("brand.name")}</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4 py-6">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-white/90 transition hover:bg-white/5 hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-4 border-t border-white/10 px-6 py-6">
            <LanguageSwitcher tone="dark" />
            <a
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              {t("nav.whatsapp")}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
