import { Globe } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";

export const LangToggle = () => {
  const { lang, setLang } = useI18n();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      className="glass rounded-full px-3 py-1.5 text-sm font-medium flex items-center gap-2 hover:border-primary/50 transition-smooth"
      aria-label="Toggle language"
    >
      <Globe className="h-4 w-4" />
      {lang === "en" ? "العربية" : "EN"}
    </button>
  );
};
