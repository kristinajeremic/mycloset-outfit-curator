import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { AuthLayout } from "@/components/auth-panel";
import { PasswordForm } from "@/components/password-form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/reset-password")({
  head: () => pageMeta("New Password", "Choose a new MyCloset password.", { private: true }),
  component: ResetPassword,
});

function ResetPassword() {
  // The emailed link signs the user in, so a session means the link was valid.
  // The type=recovery hash is not checked: the client removes it once it is used.
  const { session, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <AuthLayout title="Choose a new password" text="Checking your link…" />;
  if (!session) {
    return (
      <AuthLayout title="Link expired" text="This link is invalid or has already been used.">
        <Button asChild size="lg" className="mt-8">
          <Link to="/forgot-password">Send a new link</Link>
        </Button>
      </AuthLayout>
    );
  }
  return (
    <AuthLayout title="Choose a new password" text="You'll use it the next time you log in.">
      <PasswordForm
        askCurrent={false}
        onSaved={() => {
          toast.success("Password changed.");
          void navigate({ to: "/wardrobe" });
        }}
      />
    </AuthLayout>
  );
}
