import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ServiceCard } from "@/components/ServiceCard";
import { categories, services, CategoryKey } from "@/data/mock";
import { useI18n } from "@/i18n/I18nContext";
import { Slider } from "@/components/ui/slider";
import { Search } from "lucide-react";

const Services = () => {
  const { t } = useI18n();
  const [params] = useSearchParams();
  const initialCat = (params.get("cat") as CategoryKey) || "all";
  const [cat, setCat] = useState<CategoryKey | "all">(initialCat);
  const [price, setPrice] = useState<number>(500);
  const [minRating, setMinRating] = useState<number>(0);
  const [delivery, setDelivery] = useState<number>(14);
  const [q, setQ] = useState(params.get("q") || "");

  const filtered = useMemo(() =>
    services.filter(s =>
      (cat === "all" || s.category === cat) &&
      s.price <= price &&
      s.rating >= minRating &&
      s.delivery <= delivery &&
      (q === "" || s.title.en.toLowerCase().includes(q.toLowerCase()) || s.title.ar.includes(q))
    ), [cat, price, minRating, delivery, q]);

  return (
    <div className="container mx-auto py-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-bold">{t("nav_services")}</h1>
        <p className="text-muted-foreground mt-2">{filtered.length} results</p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="glass rounded-2xl p-6 space-y-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-semibold">{t("filter")}</h2>

          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")}
              className="w-full bg-secondary/40 rounded-lg pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("category")}</label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button onClick={() => setCat("all")} className={`text-xs px-3 py-1.5 rounded-full transition-smooth ${cat === "all" ? "bg-gradient-primary" : "bg-secondary/60 hover:bg-secondary"}`}>{t("all")}</button>
              {categories.map(c => (
                <button key={c.key} onClick={() => setCat(c.key)} className={`text-xs px-3 py-1.5 rounded-full transition-smooth ${cat === c.key ? "bg-gradient-primary" : "bg-secondary/60 hover:bg-secondary"}`}>
                  {t(c.key)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground flex justify-between"><span>{t("price")}</span><span>${price}</span></label>
            <Slider value={[price]} max={500} min={20} step={10} onValueChange={(v) => setPrice(v[0])} className="mt-3" />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground flex justify-between"><span>{t("rating")}</span><span>{minRating}+</span></label>
            <Slider value={[minRating]} max={5} min={0} step={0.5} onValueChange={(v) => setMinRating(v[0])} className="mt-3" />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground flex justify-between"><span>{t("delivery_time")}</span><span>≤ {delivery} {t("days")}</span></label>
            <Slider value={[delivery]} max={14} min={1} step={1} onValueChange={(v) => setDelivery(v[0])} className="mt-3" />
          </div>
        </aside>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </div>
  );
};

export default Services;
