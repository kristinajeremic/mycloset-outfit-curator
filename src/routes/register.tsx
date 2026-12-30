import { createFileRoute } from "@tanstack/react-router";

import { AuthPanel } from "@/components/auth-panel";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/register")({
  head: () => pageMeta("Register", "Create your private MyCloset wardrobe."),
  component: Page,
});

function Page() {
  return <AuthPanel mode="register" />;
}
