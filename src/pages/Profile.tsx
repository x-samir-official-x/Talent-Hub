import { useI18n } from "@/i18n/I18nContext";
import { sellers } from "@/data/mock";
import { BadgeCheck, Star } from "lucide-react";

const Profile = () => {
  const { t, lang } = useI18n();
  const me = sellers[0];
  return (
    <div className="container mx-auto py-12">
      <div className="glass rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-center md:items-start">
        <img src={me.avatar} alt={me.name} className="h-32 w-32 rounded-full ring-4 ring-primary/40" />
        <div className="flex-1 text-center md:text-left rtl:md:text-right">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <h1 className="font-display text-3xl font-bold">{me.name}</h1>
            <BadgeCheck className="h-6 w-6 text-accent" />
          </div>
          <p className="text-muted-foreground mt-1">{me.title[lang]}</p>
          <div className="flex items-center justify-center md:justify-start gap-4 mt-4 text-sm">
            <div className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {me.rating}</div>
            <div className="text-muted-foreground">{me.orders} {t("completed_orders")}</div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
            {me.skills.map(k => <span key={k} className="text-xs px-3 py-1 rounded-full bg-secondary/60">{k}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
