import { useI18n } from "@/i18n/I18nContext";
import { Sparkles, Heart, Globe2, Rocket } from "lucide-react";

const About = () => {
  const { t, lang } = useI18n();
  const values = [
    { icon: Sparkles, t: { en: "Quality first", ar: "الجودة أولاً" } },
    { icon: Heart, t: { en: "Human-centered", ar: "إنسانٌ أولاً" } },
    { icon: Globe2, t: { en: "Truly global", ar: "عالميّون حقًا" } },
    { icon: Rocket, t: { en: "Built to scale", ar: "مبنيّ للنمو" } },
  ];
  return (
    <div className="container mx-auto py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-6xl font-bold">{t("about_title")}</h1>
        <p className="text-muted-foreground mt-6 text-lg">{t("about_sub")}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {values.map((v, i) => (
          <div key={i} className="glass rounded-2xl p-6 text-center glow-hover">
            <div className="h-12 w-12 rounded-xl bg-gradient-primary mx-auto flex items-center justify-center mb-4 shadow-glow">
              <v.icon className="h-5 w-5" />
            </div>
            <div className="font-semibold">{v.t[lang]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
