import { Link } from "react-router-dom";
import { useShop } from "@/store/shop";
import { services } from "@/data/mock";
import { ServiceCard } from "@/components/ServiceCard";
import { useI18n } from "@/i18n/I18nContext";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Wishlist = () => {
  const { t } = useI18n();
  const wishlist = useShop(s => s.wishlist);
  const items = services.filter(s => wishlist.includes(s.id));

  if (items.length === 0) return (
    <div className="container mx-auto py-32 text-center">
      <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
      <h1 className="font-display text-3xl font-bold">{t("empty_wishlist")}</h1>
      <Link to="/services"><Button className="mt-6 bg-gradient-primary">{t("continue_shopping")}</Button></Link>
    </div>
  );

  return (
    <div className="container mx-auto py-12">
      <h1 className="font-display text-4xl font-bold mb-8">{t("wishlist")}</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
      </div>
    </div>
  );
};

export default Wishlist;
