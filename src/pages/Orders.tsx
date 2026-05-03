import { orders, services } from "@/data/mock";
import { useI18n } from "@/i18n/I18nContext";

const statusColor: Record<string, string> = {
  completed: "bg-emerald-500/20 text-emerald-300",
  active: "bg-cyan-500/20 text-cyan-300",
  pending: "bg-amber-500/20 text-amber-300",
};

const Orders = () => {
  const { t, lang } = useI18n();
  return (
    <div className="container mx-auto py-12">
      <h1 className="font-display text-4xl font-bold mb-8">{t("orders_page")}</h1>
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary/40">
            <tr className="text-left rtl:text-right text-muted-foreground text-xs uppercase tracking-wider">
              <th className="p-4">{t("order_id")}</th>
              <th className="p-4">{t("services")}</th>
              <th className="p-4">{t("buyer")}</th>
              <th className="p-4">{t("status")}</th>
              <th className="p-4">{t("price")}</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const svc = services.find(s => s.id === o.service);
              return (
                <tr key={o.id} className="border-t border-border/40">
                  <td className="p-4 font-mono text-xs">{o.id}</td>
                  <td className="p-4">{svc?.title[lang]}</td>
                  <td className="p-4 text-muted-foreground">{o.buyer}</td>
                  <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs ${statusColor[o.status]}`}>{t(o.status as any)}</span></td>
                  <td className="p-4 font-semibold">${o.price}</td>
                  <td className="p-4 text-muted-foreground">{o.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
