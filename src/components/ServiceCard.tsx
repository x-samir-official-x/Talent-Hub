import { Heart, Star, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Service } from "@/data/mock";
import { useI18n } from "@/i18n/I18nContext";
import { useShop } from "@/store/shop";
import { toast } from "sonner";

export const ServiceCard = ({ service, index = 0 }: { service: Service; index?: number }) => {
  const { lang, t } = useI18n();
  const wishlist = useShop((s) => s.wishlist);
  const toggleWishlist = useShop((s) => s.toggleWishlist);
  const inWishlist = wishlist.includes(service.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group glass rounded-2xl overflow-hidden glow-hover flex flex-col"
    >
      <Link to={`/services/${service.id}`} className="relative block aspect-[16/10] overflow-hidden">
        <img src={service.cover} alt={service.title[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        {service.badge && (
          <span className="absolute top-3 left-3 rtl:left-auto rtl:right-3 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-primary">
            {t(service.badge)}
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(service.id); toast.success(inWishlist ? "Removed" : "Added to wishlist"); }}
          className="absolute top-3 right-3 rtl:right-auto rtl:left-3 h-9 w-9 rounded-full glass flex items-center justify-center hover:scale-110 transition-smooth"
          aria-label="wishlist"
        >
          <Heart className={`h-4 w-4 ${inWishlist ? "fill-rose-500 text-rose-500" : ""}`} />
        </button>
      </Link>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2.5">
          <img src={service.sellerAvatar} alt={service.seller} className="h-7 w-7 rounded-full" />
          <span className="text-xs text-muted-foreground">{t("by")} <span className="text-foreground font-medium">{service.seller}</span></span>
        </div>
        <Link to={`/services/${service.id}`} className="font-semibold leading-snug line-clamp-2 hover:text-primary transition-smooth min-h-[3rem]">
          {service.title[lang]}
        </Link>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{service.rating}</span>
            <span className="text-muted-foreground">({service.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {service.delivery} {t(service.delivery === 1 ? "day" : "days")}
          </div>
        </div>
        <div className="border-t border-border/40 pt-3 mt-auto flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{t("starting_at")}</span>
          <span className="font-display text-lg font-bold gradient-text">${service.price}</span>
        </div>
      </div>
    </motion.div>
  );
};
