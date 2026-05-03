import { useParams, Link } from "react-router-dom";
import { services } from "@/data/mock";
import { useI18n } from "@/i18n/I18nContext";
import { useShop } from "@/store/shop";
import { Button } from "@/components/ui/button";
import { Star, Clock, BadgeCheck, Heart, ShoppingBag, Check } from "lucide-react";
import { toast } from "sonner";

const ServiceDetails = () => {
  const { id } = useParams();
  const { lang, t } = useI18n();
  const service = services.find(s => s.id === id);
  const { cart, wishlist, toggleCart, toggleWishlist } = useShop();

  if (!service) return (
    <div className="container mx-auto py-32 text-center">
      <h1 className="font-display text-3xl">Service not found</h1>
      <Link to="/services" className="text-primary hover:underline mt-4 inline-block">← Back to services</Link>
    </div>
  );

  const inCart = cart.includes(service.id);
  const inWishlist = wishlist.includes(service.id);
  const features = ["Source files included", "Commercial use", "3 revisions", "Fast turnaround"];

  return (
    <div className="container mx-auto py-12 grid lg:grid-cols-[1fr_380px] gap-10">
      <div>
        <div className="aspect-[16/10] rounded-2xl overflow-hidden glass">
          <img src={service.cover} alt={service.title[lang]} className="w-full h-full object-cover" />
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold mt-8">{service.title[lang]}</h1>
        <div className="flex items-center gap-4 mt-4 flex-wrap">
          <div className="flex items-center gap-2">
            <img src={service.sellerAvatar} alt={service.seller} className="h-9 w-9 rounded-full" />
            <span className="font-medium">{service.seller}</span>
            <BadgeCheck className="h-4 w-4 text-accent" />
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{service.rating}</span>
            <span className="text-muted-foreground">({service.reviews} {t("orders")})</span>
          </div>
        </div>
        <div className="mt-8 glass rounded-2xl p-6">
          <h2 className="font-semibold text-xl mb-3">About this service</h2>
          <p className="text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "خدمة احترافية مصممة لتلبية احتياجاتك. سأعمل معك خطوة بخطوة لضمان الحصول على نتيجة استثنائية تتجاوز توقعاتك. سنوات من الخبرة وآلاف العملاء السعداء حول العالم."
              : "A professional, hand-crafted service designed to meet your needs. I'll work with you step-by-step to ensure an exceptional result that exceeds your expectations. Years of experience, thousands of happy clients worldwide."}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            {features.map(f => (
              <div key={f} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 h-fit glass rounded-2xl p-6 space-y-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted-foreground">{t("starting_at")}</span>
          <span className="font-display text-3xl font-bold gradient-text">${service.price}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" /> {service.delivery} {t(service.delivery === 1 ? "day" : "days")} delivery
        </div>
        <Button onClick={() => { toggleCart(service.id); toast.success(inCart ? "Removed from cart" : "Added to cart"); }}
          className="w-full bg-gradient-primary shadow-glow hover:opacity-90">
          <ShoppingBag className="h-4 w-4 mr-2 rtl:mr-0 rtl:ml-2" />
          {inCart ? t("remove") : t("add_to_cart")}
        </Button>
        <Button onClick={() => toggleWishlist(service.id)} variant="outline" className="w-full">
          <Heart className={`h-4 w-4 mr-2 rtl:mr-0 rtl:ml-2 ${inWishlist ? "fill-rose-500 text-rose-500" : ""}`} />
          {t("add_to_wishlist")}
        </Button>
      </aside>
    </div>
  );
};

export default ServiceDetails;
