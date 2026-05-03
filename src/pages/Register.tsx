import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const Register = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (user) navigate("/dashboard"); }, [user, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: { full_name: name, role },
      },
    });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Account created");
    navigate("/dashboard");
  };

  return (
    <div className="container mx-auto py-16 max-w-md">
      <div className="glass rounded-3xl p-8">
        <div className="flex justify-center mb-6"><Logo /></div>
        <h1 className="font-display text-2xl font-bold text-center">{t("register_title")}</h1>
        <p className="text-sm text-muted-foreground text-center mt-2">{t("register_sub")}</p>
        <form onSubmit={onSubmit} className="space-y-4 mt-8">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("name")}</label>
            <input required value={name} onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("email")}</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("password")}</label>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("role")}</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {(["buyer", "seller"] as const).map(r => (
                <button key={r} type="button" onClick={() => setRole(r)}
                  className={`py-3 rounded-lg text-sm font-medium transition-smooth ${role === r ? "bg-gradient-primary" : "bg-secondary/40 hover:bg-secondary"}`}>
                  {t(r === "buyer" ? "role_buyer" : "role_seller")}
                </button>
              ))}
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-gradient-primary shadow-glow">
            {loading ? "..." : t("sign_up")}
          </Button>
        </form>
        <p className="text-center text-sm text-muted-foreground mt-6">
          {t("have_account")} <Link to="/login" className="text-primary hover:underline">{t("sign_in")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
