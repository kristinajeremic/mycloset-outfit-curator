import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthAlert, AuthLayout } from "@/components/auth-panel";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/forgot-password")({
  head: () => pageMeta("Forgot Password", "Reset your MyCloset password."),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    setError(null);
    setPending(true);
    try {
      const { error: failure } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (failure) setError(failure.message);
      else setSent(true);
    } catch {
      setError("Check your connection and try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Forgot your password?"}
      text={
        sent
          ? "If that address has an account, a link to choose a new password is on its way."
          : "Enter your email and we'll send you a link to choose a new password."
      }
    >
      {error && <AuthAlert title="We couldn't send the link" message={error} />}
      {!sent && (
        <form method="post" onSubmit={(event) => void submit(event)} className="mt-8 grid gap-6">
          <FormField label="Email">
            {(props) => (
              <Input {...props} name="email" type="email" autoComplete="email" required />
            )}
          </FormField>
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Sending…" : "Send link"}
          </Button>
        </form>
      )}
      <p className="mt-6 text-sm">
        <Link to="/login" className="font-medium underline underline-offset-4">
          Back to login
        </Link>
      </p>
    </AuthLayout>
  );
}
