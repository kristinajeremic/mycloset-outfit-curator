import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { ItemForm } from "@/components/item-form";
import { PageHeading } from "@/components/page-states";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/_authenticated/add-item")({
  head: () => pageMeta("Add Item", "Add a clothing item to your wardrobe.", { private: true }),
  component: AddItem,
});

function AddItem() {
  const { userId } = Route.useRouteContext();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-16">
      <PageHeading title="Add Item" />
      <ItemForm
        userId={userId}
        onSaved={() => {
          toast.success("Item added to your wardrobe.");
          void navigate({ to: "/wardrobe" });
        }}
      />
    </div>
  );
}
