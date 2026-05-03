import { useI18n } from "@/i18n/I18nContext";
import { orders, services } from "@/data/mock";
import { TrendingUp, ShoppingBag, DollarSign, Package, Trash2 } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface MyService {
  id: string; title: string; category: string; price: number;
  delivery_days: number; cover_url: string | null; created_at: string;
}

const revenueData = [
  { d: "Mon", v: 420 }, { d: "Tue", v: 680 }, { d: "Wed", v: 540 },
  { d: "Thu", v: 920 }, { d: "Fri", v: 760 }, { d: "Sat", v: 1100 }, { d: "Sun", v: 980 },
];

const ordersData = [
  { d: "W1", v: 12 }, { d: "W2", v: 19 }, { d: "W3", v: 15 }, { d: "W4", v: 28 },
];

const Stat = ({ icon: Icon, label, value, accent = "from-indigo-500 to-purple-500" }: any) => (
  <div className="glass rounded-2xl p-5">
    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${accent} flex items-center justify-center mb-3`}><Icon className="h-5 w-5" /></div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
    <div className="font-display text-2xl font-bold mt-1">{value}</div>
  </div>
);

const Dashboard = () => {
  const { t, lang } = useI18n();
  const [view, setView] = useState<"seller" | "buyer" | "admin">("seller");
  const titleKey = view === "seller" ? "seller_dashboard" : view === "buyer" ? "buyer_dashboard" : "admin_dashboard";
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [myServices, setMyServices] = useState<MyService[]>([]);

  useEffect(() => { if (!authLoading && !user) navigate("/login"); }, [user, authLoading, navigate]);

  const loadMine = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("services").select("id,title,category,price,delivery_days,cover_url,created_at")
      .eq("user_id", user.id).order("created_at", { ascending: false });
    if (error) { toast.error(error.message); return; }
    setMyServices(data || []);
  };
  useEffect(() => { loadMine(); }, [user]);

  const remove = async (id: string) => {
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted");
    setMyServices((s) => s.filter((x) => x.id !== id));
  };

  return (
    <div className="container mx-auto py-12">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">{t(titleKey)}</h1>
          {user && <p className="text-sm text-muted-foreground mt-1">{user.email} · <button onClick={() => { signOut(); navigate("/"); }} className="text-primary hover:underline">Sign out</button></p>}
        </div>
        <div className="glass rounded-full p-1 flex">
          {(["seller", "buyer", "admin"] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-smooth ${view === v ? "bg-gradient-primary" : "text-muted-foreground"}`}>
              {v[0].toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Stat icon={DollarSign} label={t("revenue")} value="$12,840" />
        <Stat icon={ShoppingBag} label={t("active_orders")} value="24" accent="from-cyan-500 to-blue-500" />
        <Stat icon={Package} label={t("services_count")} value="18" accent="from-emerald-500 to-teal-500" />
        <Stat icon={TrendingUp} label={t("completed")} value="312" accent="from-pink-500 to-rose-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">{t("revenue")}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Line type="monotone" dataKey="v" stroke="url(#grad1)" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">{t("orders_page")}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersData}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Bar dataKey="v" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">My services ({myServices.length})</h3>
            <Link to="/services/new"><Button size="sm" className="bg-gradient-primary">{t("add_service")}</Button></Link>
          </div>
          <div className="space-y-3 mb-6">
            {myServices.length === 0 && <p className="text-sm text-muted-foreground">No services yet. Click "{t("add_service")}" to publish your first one.</p>}
            {myServices.map(s => (
              <div key={s.id} className="flex items-center gap-3 p-2 hover:bg-secondary/40 rounded-lg">
                {s.cover_url ? <img src={s.cover_url} alt="" className="h-10 w-14 rounded object-cover" /> : <div className="h-10 w-14 rounded bg-secondary" />}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium line-clamp-1">{s.title}</div>
                  <div className="text-xs text-muted-foreground">${s.price} · {s.delivery_days}d</div>
                </div>
                <button onClick={() => remove(s.id)} className="p-2 hover:bg-destructive/20 rounded text-destructive" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <h3 className="font-semibold mb-4">{t("recent_orders")}</h3>
          <div className="space-y-3">
            {orders.map(o => {
              const svc = services.find(s => s.id === o.service);
              return (
                <div key={o.id} className="flex items-center gap-3 p-2 hover:bg-secondary/40 rounded-lg">
                  <img src={svc?.cover} alt="" className="h-10 w-14 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium line-clamp-1">{svc?.title[lang]}</div>
                    <div className="text-xs text-muted-foreground">{o.id} · {o.buyer}</div>
                  </div>
                  <div className="font-semibold text-sm">${o.price}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">{t("top_services")}</h3>
          <div className="space-y-3">
            {services.slice(0, 4).map(s => (
              <div key={s.id} className="flex items-center gap-3 p-2 hover:bg-secondary/40 rounded-lg">
                <img src={s.cover} alt="" className="h-10 w-14 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium line-clamp-1">{s.title[lang]}</div>
                  <div className="text-xs text-muted-foreground">★ {s.rating} · {s.reviews} {t("orders")}</div>
                </div>
                <div className="font-semibold text-sm">${s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
