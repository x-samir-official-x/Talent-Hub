import { Logo } from "./Logo";
import { useI18n } from "@/i18n/I18nContext";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="mt-32 border-t border-border/40 bg-background/40 backdrop-blur-xl">
      <div className="container mx-auto py-16 grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground max-w-xs">{t("footer_about")}</p>
          <div className="flex gap-2">
            {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="p-2 rounded-lg glass hover:border-primary/50 transition-smooth" aria-label="social">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{t("footer_company")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/about" className="hover:text-foreground">{t("nav_about")}</a></li>
            <li><a href="/contact" className="hover:text-foreground">{t("nav_contact")}</a></li>
            <li><a href="#" className="hover:text-foreground">Careers</a></li>
            <li><a href="#" className="hover:text-foreground">Press</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{t("footer_resources")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/categories" className="hover:text-foreground">{t("nav_categories")}</a></li>
            <li><a href="/services" className="hover:text-foreground">{t("nav_services")}</a></li>
            <li><a href="#" className="hover:text-foreground">Help center</a></li>
            <li><a href="#" className="hover:text-foreground">Community</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{t("footer_legal")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Cookies</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t("brand")}. {t("footer_rights")}
      </div>
    </footer>
  );
};
