import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";

const Login = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (user) navigate("/dashboard"); }, [user, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Signed in");
    navigate("/dashboard");
  };

  return (
    <div className="container mx-auto py-16 max-w-md">
      <div className="glass rounded-3xl p-8">
        <div className="flex justify-center mb-6"><Logo /></div>
        <h1 className="font-display text-2xl font-bold text-center">{t("login_title")}</h1>
        <p className="text-sm text-muted-foreground text-center mt-2">{t("login_sub")}</p>
        <form onSubmit={onSubmit} className="space-y-4 mt-8">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("email")}</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">{t("password")}</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 bg-secondary/40 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-gradient-primary shadow-glow">
            {loading ? "..." : t("sign_in")}
          </Button>
        </form>
        <p className="text-center text-sm text-muted-foreground mt-6">
          {t("no_account")} <Link to="/register" className="text-primary hover:underline">{t("sign_up")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
