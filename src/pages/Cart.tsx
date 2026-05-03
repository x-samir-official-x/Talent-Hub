import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nContext";
import { useShop } from "@/store/shop";
import { services } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

const Cart = () => {
  const { t, lang } = useI18n();
  const { cart, removeFromCart, clearCart } = useShop();
  const items = services.filter(s => cart.includes(s.id));
  const total = items.reduce((sum, s) => sum + s.price, 0);

  if (items.length === 0) return (
    <div className="container mx-auto py-32 text-center">
      <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
      <h1 className="font-display text-3xl font-bold">{t("empty_cart")}</h1>
      <Link to="/services"><Button className="mt-6 bg-gradient-primary">{t("continue_shopping")}</Button></Link>
    </div>
  );

  return (
    <div className="container mx-auto py-12 grid lg:grid-cols-[1fr_360px] gap-8">
      <div>
        <h1 className="font-display text-4xl font-bold mb-8">{t("cart")}</h1>
        <div className="space-y-4">
          {items.map(s => (
            <div key={s.id} className="glass rounded-2xl p-4 flex gap-4 items-center">
              <img src={s.cover} alt="" className="h-20 w-28 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <Link to={`/services/${s.id}`} className="font-semibold line-clamp-1 hover:text-primary">{s.title[lang]}</Link>
                <div className="text-xs text-muted-foreground mt-1">{t("by")} {s.seller}</div>
                <div className="font-display font-bold gradient-text mt-1">${s.price}</div>
              </div>
              <button onClick={() => removeFromCart(s.id)} className="p-2 hover:bg-destructive/20 rounded-lg" aria-label="remove">
                <Trash2 className="h-4 w-4 text-destructive" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <aside className="glass rounded-2xl p-6 h-fit lg:sticky lg:top-24 space-y-4">
        <h2 className="font-semibold">{t("checkout")}</h2>
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">{items.length} items</span><span>${total}</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Service fee</span><span>${(total * 0.05).toFixed(0)}</span></div>
        <div className="border-t border-border/40 pt-4 flex justify-between font-semibold">
          <span>{t("total")}</span><span className="font-display gradient-text text-xl">${(total * 1.05).toFixed(0)}</span>
        </div>
        <Button onClick={() => { toast.success("Order placed!"); clearCart(); }} className="w-full bg-gradient-primary shadow-glow">{t("place_order")}</Button>
      </aside>
    </div>
  );
};

export default Cart;
