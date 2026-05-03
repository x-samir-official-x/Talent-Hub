import { Link, useLocation } from "react-router-dom";
import { useI18n } from "@/i18n/I18nContext";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const { t } = useI18n();
  const location = useLocation();
  return (
    <div className="container mx-auto py-32 text-center">
      <div className="font-display text-8xl md:text-9xl font-bold gradient-text">404</div>
      <h1 className="font-display text-3xl mt-4 font-bold">{t("not_found_title")}</h1>
      <p className="text-muted-foreground mt-3">{t("not_found_sub")}</p>
      <p className="text-xs text-muted-foreground/60 mt-2 font-mono">{location.pathname}</p>
      <Link to="/"><Button className="mt-8 bg-gradient-primary shadow-glow">{t("go_home")}</Button></Link>
    </div>
  );
};

export default NotFound;
