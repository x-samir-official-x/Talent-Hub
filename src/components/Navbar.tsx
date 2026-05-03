import { NavLink } from "react-router-dom";
import { Menu, ShoppingBag, Heart, X, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { LangToggle } from "./LangToggle";
import { useI18n } from "@/i18n/I18nContext";
import { useShop } from "@/store/shop";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "./ui/button";

const links = [
  { to: "/", key: "nav_home" as const },
  { to: "/services", key: "nav_services" as const },
  { to: "/categories", key: "nav_categories" as const },
  { to: "/about", key: "nav_about" as const },
  { to: "/contact", key: "nav_contact" as const },
];

export const Navbar = () => {
  const { t } = useI18n();
  const cart = useShop((s) => s.cart);
  const wishlist = useShop((s) => s.wishlist);
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
      <div className="container mx-auto flex items-center justify-between h-16 gap-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  isActive ? "text-foreground bg-secondary/60" : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <NavLink to="/wishlist" className="relative p-2 rounded-lg hover:bg-secondary/60 transition-smooth hidden sm:inline-flex" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-gradient-primary text-[10px] rounded-full h-4 min-w-4 px-1 flex items-center justify-center font-semibold">{wishlist.length}</span>}
          </NavLink>
          <NavLink to="/cart" className="relative p-2 rounded-lg hover:bg-secondary/60 transition-smooth" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-gradient-primary text-[10px] rounded-full h-4 min-w-4 px-1 flex items-center justify-center font-semibold">{cart.length}</span>}
          </NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className="hidden md:inline-flex">
                <Button variant="ghost" size="sm"><LayoutDashboard className="h-4 w-4 mr-1" />{t("nav_dashboard")}</Button>
              </NavLink>
              <Button size="sm" variant="outline" onClick={() => signOut()} className="hidden md:inline-flex">Sign out</Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="hidden md:inline-flex">
                <Button variant="ghost" size="sm">{t("nav_login")}</Button>
              </NavLink>
              <NavLink to="/register" className="hidden md:inline-flex">
                <Button size="sm" className="bg-gradient-primary hover:opacity-90 shadow-glow">{t("nav_register")}</Button>
              </NavLink>
            </>
          )}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-secondary/60" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="container mx-auto py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => `px-4 py-3 rounded-lg text-sm font-medium ${isActive ? "bg-secondary/60" : ""}`}>
                {t(l.key)}
              </NavLink>
            ))}
            <div className="flex gap-2 mt-2">
              <NavLink to="/login" onClick={() => setOpen(false)} className="flex-1"><Button variant="outline" className="w-full">{t("nav_login")}</Button></NavLink>
              <NavLink to="/register" onClick={() => setOpen(false)} className="flex-1"><Button className="w-full bg-gradient-primary">{t("nav_register")}</Button></NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
