import { useI18n } from "@/i18n/I18nContext";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const { t } = useI18n();
  return (
    <div className="container mx-auto py-16 grid lg:grid-cols-2 gap-10">
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-bold">{t("contact_title")}</h1>
        <p className="text-muted-foreground mt-4">{t("contact_sub")}</p>
        <div className="space-y-4 mt-10">
          {[
            { icon: Mail, label: "hello@talenthub.io" },
            { icon: MessageCircle, label: "Live chat 24/7" },
            { icon: MapPin, label: "Cairo · Dubai · Berlin · NYC" },
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-3 glass rounded-xl p-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center"><Icon className="h-5 w-5" /></div>
              <span className="text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent!"); }} className="glass rounded-2xl p-8 space-y-4">
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("name")}</label>
          <input required className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("email")}</label>
          <input type="email" required className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("message")}</label>
          <textarea required rows={5} className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
        </div>
        <Button type="submit" className="w-full bg-gradient-primary shadow-glow">{t("send")}</Button>
      </form>
    </div>
  );
};

export default Contact;
