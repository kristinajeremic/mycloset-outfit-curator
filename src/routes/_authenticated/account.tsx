import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { PageHeading } from "@/components/page-states";
import { PasswordForm } from "@/components/password-form";
import { useAuth } from "@/hooks/use-auth";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => pageMeta("My Account", "Manage your MyCloset account.", { private: true }),
  component: Account,
});

function Account() {
  const { session } = useAuth();
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-16">
      <PageHeading title="My Account" />
      <div className="mt-10 max-w-md">
        <p className="break-words text-muted-foreground">Logged in as {session?.user.email}</p>
        <h2 className="mt-10 text-2xl">Change password</h2>
        <PasswordForm askCurrent onSaved={() => toast.success("Password changed.")} />
      </div>
    </div>
  );
}
