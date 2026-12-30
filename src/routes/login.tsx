import { createFileRoute } from "@tanstack/react-router";

import { AuthPanel } from "@/components/auth-panel";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/login")({
  head: () => pageMeta("Login", "Log in to your MyCloset wardrobe."),
  component: Page,
});

function Page() {
  return <AuthPanel mode="login" />;
}
