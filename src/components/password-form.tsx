import { useState, type FormEvent } from "react";

import { AuthAlert } from "@/components/auth-panel";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

interface PasswordFormProps {
  /** Ask for the current password; a reset link is exempt. */
  askCurrent: boolean;
  onSaved: () => void;
}

export function PasswordForm({ askCurrent, onSaved }: PasswordFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    setError(null);
    setPending(true);
    try {
      const { error: failure } = await supabase.auth.updateUser({
        password: String(form.get("password")),
        ...(askCurrent ? { current_password: String(form.get("current")) } : {}),
      });
      if (failure) {
        setError(failure.message);
        return;
      }
      element.reset();
      onSaved();
    } catch {
      setError("Check your connection and try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      {error && <AuthAlert title="Your password was not changed" message={error} />}
      <form method="post" onSubmit={(event) => void submit(event)} className="mt-8 grid gap-6">
        {askCurrent && (
          <FormField label="Current password">
            {(props) => (
              <Input
                {...props}
                name="current"
                type="password"
                autoComplete="current-password"
                required
              />
            )}
          </FormField>
        )}
        <FormField label="New password">
          {(props) => (
            <Input
              {...props}
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
            />
          )}
        </FormField>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Saving…" : "Save password"}
        </Button>
      </form>
    </>
  );
}
