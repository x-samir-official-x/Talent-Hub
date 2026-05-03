import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { categories, services } from "@/data/mock";
import { useI18n } from "@/i18n/I18nContext";

const Categories = () => {
  const { t } = useI18n();
  return (
    <div className="container mx-auto py-12">
      <h1 className="font-display text-4xl font-bold">{t("nav_categories")}</h1>
      <p className="text-muted-foreground mt-2">{t("sec_categories_sub")}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {categories.map(c => {
          const Icon = (Icons as any)[c.icon] || Icons.Sparkles;
          const count = services.filter(s => s.category === c.key).length;
          return (
            <Link key={c.key} to={`/services?cat=${c.key}`} className="group glass rounded-2xl p-6 glow-hover flex items-center gap-4">
              <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center shadow-glow`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-semibold">{t(c.key)}</div>
                <div className="text-xs text-muted-foreground">{count} {t("services")}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
