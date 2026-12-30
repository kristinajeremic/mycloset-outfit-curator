import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import editorial from "@/assets/editorial.jpg.asset.json";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

const LINK = "font-medium underline underline-offset-4";

interface AuthLayoutProps {
  title: string;
  text: string;
  children?: ReactNode;
}

export function AuthLayout({ title, text, children }: AuthLayoutProps) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 md:grid-cols-2 md:gap-16 md:py-16">
      <img
        src={editorial.url}
        alt="Woman in an ivory silk shirt and sand trousers beside a tall window"
        width={1104}
        height={1472}
        className="hidden aspect-4/5 w-full rounded-2xl object-cover object-top md:block"
      />
      <div className="flex max-w-md flex-col justify-center py-8">
        <h1 className="text-5xl leading-tight">{title}</h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">{text}</p>
        {children}
      </div>
    </div>
  );
}

export function AuthAlert({ title, message }: { title: string; message: string }) {
  return (
    <div role="alert" className="mt-6 rounded-lg border border-destructive p-4 text-sm">
      <p className="font-medium text-destructive">{title}</p>
      <p className="mt-1">{message}</p>
    </div>
  );
}

export function AuthPanel({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const userId = session?.user.id;
  const isLogin = mode === "login";

  useEffect(() => {
    if (userId) void navigate({ to: "/wardrobe", replace: true });
  }, [userId, navigate]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    setError(null);
    setPending(true);
    try {
      const { data, error: failure } = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: window.location.origin },
          });
      if (failure) setError(failure.message);
      else if (!data.session) setSentTo(email);
    } catch {
      setError("Check your connection and try again.");
    } finally {
      setPending(false);
    }
  };

  if (sentTo) {
    return (
      <AuthLayout
        title="Check your email"
        text={`We sent a confirmation link to ${sentTo}. Open it to activate your account.`}
      >
        <p className="mt-6 text-sm">
          Already confirmed?{" "}
          <Link to="/login" className={LINK}>
            Login
          </Link>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={isLogin ? "Welcome back" : "Start your closet"}
      text={
        isLogin
          ? "Log in to see your wardrobe and outfits."
          : "Create a private account for your clothes and outfits."
      }
    >
      {error && (
        <AuthAlert
          title={`${isLogin ? "Login" : "Registration"} did not complete`}
          message={error}
        />
      )}
      <form method="post" onSubmit={(event) => void submit(event)} className="mt-8 grid gap-6">
        <FormField label="Email">
          {(props) => <Input {...props} name="email" type="email" autoComplete="email" required />}
        </FormField>
        <FormField label="Password">
          {(props) => (
            <Input
              {...props}
              name="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              {...(isLogin ? {} : { minLength: 6 })}
              required
            />
          )}
        </FormField>
        <Button type="submit" size="lg" className="w-full" disabled={loading || pending}>
          {pending ? "Please wait…" : isLogin ? "Login" : "Create account"}
        </Button>
      </form>
      {isLogin && (
        <p className="mt-6 text-sm">
          <Link to="/forgot-password" className={LINK}>
            Forgot your password?
          </Link>
        </p>
      )}
      <p className="mt-6 text-sm">
        {isLogin ? "New to MyCloset? " : "Already have an account? "}
        <Link to={isLogin ? "/register" : "/login"} className={LINK}>
          {isLogin ? "Register" : "Login"}
        </Link>
      </p>
    </AuthLayout>
  );
}
