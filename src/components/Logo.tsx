import logo from "@/assets/logo.png";
import { useI18n } from "@/i18n/I18nContext";

export const Logo = ({ size = 36 }: { size?: number }) => {
  const { t } = useI18n();
  return (
    <a href="/" className="flex items-center gap-2.5 group">
      <img
        src={logo}
        alt="TalentHub logo"
        width={size}
        height={size}
        className="rounded-lg transition-transform group-hover:rotate-6"
        style={{ width: size, height: size }}
      />
      <span className="font-display text-xl font-bold tracking-tight">
        <span className="gradient-text">{t("brand")}</span>
      </span>
    </a>
  );
};
