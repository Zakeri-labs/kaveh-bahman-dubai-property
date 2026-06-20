import { Link } from "@tanstack/react-router";
import { Home, Building2, User, MessageCircle } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { WHATSAPP_URL } from "@/lib/contact-links";

export function MobileBottomBar() {
  const { t } = useT();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.2)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4">
        <Link
          to="/"
          className="flex flex-col items-center gap-1 py-2.5 text-[10px] text-foreground/80 hover:text-primary"
        >
          <Home className="h-5 w-5" />
          {t("nav.home")}
        </Link>
        <Link
          to="/services"
          className="flex flex-col items-center gap-1 py-2.5 text-[10px] text-foreground/80 hover:text-primary"
        >
          <Building2 className="h-5 w-5" />
          {t("nav.services")}
        </Link>
        <Link
          to="/about"
          className="flex flex-col items-center gap-1 py-2.5 text-[10px] text-foreground/80 hover:text-primary"
        >
          <User className="h-5 w-5" />
          {t("nav.about")}
        </Link>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 bg-primary py-2.5 text-[10px] font-semibold text-primary-foreground"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
