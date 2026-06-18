import { Globe } from "lucide-react";
import { useT, type Lang } from "@/i18n/LanguageProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LABELS: Record<Lang, string> = {
  en: "English",
  ar: "العربية",
  fa: "فارسی",
};

export function LanguageSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang } = useT();
  const isDark = tone === "dark";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
          isDark
            ? "border-white/25 text-white/90 hover:bg-white/10"
            : "border-foreground/15 text-foreground/80 hover:bg-foreground/5"
        }`}
        aria-label="Select language"
      >
        <Globe className="h-3.5 w-3.5" />
        {LABELS[lang]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {(["en", "ar", "fa"] as Lang[]).map((l) => (
          <DropdownMenuItem key={l} onClick={() => setLang(l)}>
            {LABELS[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
