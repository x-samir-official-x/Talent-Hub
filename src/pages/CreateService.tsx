import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/i18n/I18nContext";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/mock";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(20).max(2000),
  category: z.string().min(1),
  price: z.number().positive().max(100000),
  delivery_days: z.number().int().min(1).max(60),
  cover_url: z.string().url().max(500).optional().or(z.literal("")),
});

const CreateService = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [form, setForm] = useState({
    title: "", description: "", category: "cat_design",
    price: 50, delivery_days: 3, cover_url: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { if (!authLoading && !user) navigate("/login"); }, [user, authLoading, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    if (!user) return;
    setSubmitting(true);
    const { error } = await supabase.from("services").insert({
      user_id: user.id,
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      price: parsed.data.price,
      delivery_days: parsed.data.delivery_days,
      cover_url: parsed.data.cover_url || null,
    });
    setSubmitting(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Service published");
    navigate("/dashboard");
  };

  const set = <K extends keyof typeof form>(k: K, v: typeof form[K]) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="container mx-auto py-12 max-w-2xl">
      <div className="glass rounded-3xl p-8">
        <h1 className="font-display text-3xl font-bold">{t("add_service")}</h1>
        <p className="text-muted-foreground mt-2">Publish a new service to the marketplace</p>
        <form onSubmit={onSubmit} className="space-y-5 mt-8">
          <Field label="Title">
            <input required value={form.title} onChange={(e) => set("title", e.target.value)} className={inputCls} />
          </Field>
          <Field label="Description">
            <textarea required rows={5} value={form.description} onChange={(e) => set("description", e.target.value)} className={inputCls} />
          </Field>
          <Field label={t("category")}>
            <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
              {categories.map(c => <option key={c.key} value={c.key}>{t(c.key)}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label={`${t("price")} ($)`}>
              <input type="number" min={1} required value={form.price} onChange={(e) => set("price", Number(e.target.value))} className={inputCls} />
            </Field>
            <Field label={`${t("delivery_time")} (${t("days")})`}>
              <input type="number" min={1} max={60} required value={form.delivery_days} onChange={(e) => set("delivery_days", Number(e.target.value))} className={inputCls} />
            </Field>
          </div>
          <Field label="Cover image URL (optional)">
            <input type="url" value={form.cover_url} onChange={(e) => set("cover_url", e.target.value)} className={inputCls} placeholder="https://…" />
          </Field>
          <Button type="submit" disabled={submitting} className="w-full bg-gradient-primary shadow-glow">
            {submitting ? "..." : t("add_service")}
          </Button>
        </form>
      </div>
    </div>
  );
};

const inputCls = "w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40";
const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
    {children}
  </div>
);

export default CreateService;
