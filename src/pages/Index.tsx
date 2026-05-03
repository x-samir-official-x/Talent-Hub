import { motion } from "framer-motion";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nContext";
import { categories, services, sellers, testimonials } from "@/data/mock";
import { ServiceCard } from "@/components/ServiceCard";
import { Link } from "react-router-dom";
import { Star, BadgeCheck } from "lucide-react";

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="font-display text-3xl md:text-4xl font-bold gradient-text">{value}</div>
    <div className="text-xs md:text-sm text-muted-foreground mt-1">{label}</div>
  </div>
);

const Index = () => {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/30 blur-3xl animate-blob pointer-events-none" />
        <div className="absolute top-40 right-0 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-blob pointer-events-none" style={{ animationDelay: "4s" }} />

        <div className="container mx-auto relative pt-20 pb-24 md:pt-28 md:pb-32 text-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs md:text-sm mb-6">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-muted-foreground">{t("tagline")}</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.05]">
            {t("hero_title")}<br />
            <span className="gradient-text">{t("hero_title_2")}</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("hero_sub")}
          </motion.p>

          <motion.form
            onSubmit={(e) => { e.preventDefault(); navigate(`/services?q=${encodeURIComponent(query)}`); }}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 max-w-2xl mx-auto flex glass rounded-2xl p-2 gap-2 items-center"
          >
            <Search className="h-5 w-5 text-muted-foreground ml-3 rtl:ml-0 rtl:mr-3 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("hero_search_ph")}
              className="flex-1 bg-transparent outline-none text-sm md:text-base placeholder:text-muted-foreground py-2"
            />
            <Button type="submit" className="bg-gradient-primary hover:opacity-90 shadow-glow rounded-xl">
              {t("search")}
            </Button>
          </motion.form>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Button onClick={() => navigate("/services")} variant="ghost" className="gap-2">
              {t("hero_cta_primary")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Button>
            <Button onClick={() => navigate("/register")} variant="outline">{t("hero_cta_secondary")}</Button>
          </motion.div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <Stat value="120k+" label={t("stat_talents")} />
            <Stat value="2.4M" label={t("stat_orders")} />
            <Stat value="160+" label={t("stat_countries")} />
            <Stat value="98%" label={t("stat_satisfaction")} />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container mx-auto py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">{t("sec_categories")}</h2>
            <p className="text-muted-foreground mt-2">{t("sec_categories_sub")}</p>
          </div>
          <Link to="/categories" className="text-sm text-primary hover:underline">{t("nav_categories")} →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((c, i) => {
            const Icon = (Icons as any)[c.icon] || Sparkles;
            return (
              <motion.div key={c.key}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}>
                <Link to={`/services?cat=${c.key}`} className="group glass rounded-2xl p-5 flex flex-col items-start gap-3 glow-hover h-full">
                  <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center shadow-glow`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="font-medium text-sm">{t(c.key)}</div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container mx-auto py-12">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">{t("sec_featured")}</h2>
            <p className="text-muted-foreground mt-2">{t("sec_featured_sub")}</p>
          </div>
          <Link to="/services" className="text-sm text-primary hover:underline">{t("nav_services")} →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.slice(0, 8).map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </section>

      {/* TOP SELLERS */}
      <section className="container mx-auto py-20">
        <div className="mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold">{t("sec_top_sellers")}</h2>
          <p className="text-muted-foreground mt-2">{t("sec_top_sellers_sub")}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sellers.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-6 text-center glow-hover">
              <div className="relative inline-block mb-4">
                <img src={s.avatar} alt={s.name} className="h-20 w-20 rounded-full ring-2 ring-primary/40" />
                {s.verified && <span className="absolute -bottom-1 -right-1 bg-gradient-primary rounded-full p-1"><BadgeCheck className="h-4 w-4 text-white" /></span>}
              </div>
              <div className="font-semibold">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.title[lang]}</div>
              <div className="flex items-center justify-center gap-1 mt-3 text-sm">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold">{s.rating}</span>
                <span className="text-muted-foreground">· {s.orders} {t("completed_orders")}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
                {s.skills.map((k) => <span key={k} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary/60 text-muted-foreground">{k}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold">{t("sec_how")}</h2>
          <p className="text-muted-foreground mt-2">{t("sec_how_sub")}</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n, i) => (
            <motion.div key={n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 relative">
              <div className="font-display text-5xl font-bold gradient-text opacity-90">0{n}</div>
              <h3 className="font-semibold mt-3">{t(`step${n}_title` as any)}</h3>
              <p className="text-sm text-muted-foreground mt-2">{t(`step${n}_desc` as any)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto py-20">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-14">{t("sec_testimonials")}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t2, i) => (
            <motion.blockquote key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6">
              <div className="text-amber-400 mb-3">★★★★★</div>
              <p className="text-sm leading-relaxed">"{t2.text[lang]}"</p>
              <div className="flex items-center gap-3 mt-5">
                <img src={t2.avatar} alt={t2.name} className="h-10 w-10 rounded-full" />
                <div>
                  <div className="text-sm font-semibold">{t2.name}</div>
                  <div className="text-xs text-muted-foreground">{t2.role[lang]}</div>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto py-20">
        <div className="relative glass rounded-3xl p-10 md:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-20" />
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl font-bold max-w-2xl mx-auto">{t("cta_join_title")}</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">{t("cta_join_sub")}</p>
            <Button onClick={() => navigate("/register")} size="lg" className="mt-8 bg-gradient-primary shadow-glow hover:opacity-90">
              {t("cta_join_btn")} <ArrowRight className="h-4 w-4 ml-2 rtl:ml-0 rtl:mr-2 rtl:rotate-180" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
