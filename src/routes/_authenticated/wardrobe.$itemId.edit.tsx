import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { ItemForm } from "@/components/item-form";
import { ItemLoader } from "@/components/item-loader";
import { PageHeading } from "@/components/page-states";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/_authenticated/wardrobe/$itemId/edit")({
  head: () => pageMeta("Edit Item", "Edit a clothing item.", { private: true }),
  component: EditItem,
});

function EditItem() {
  const { userId } = Route.useRouteContext();
  const { itemId } = Route.useParams();
  const navigate = useNavigate();

  return (
    <ItemLoader userId={userId} itemId={itemId}>
      {(item) => (
        <>
          <PageHeading title="Edit Item" />
          <ItemForm
            userId={userId}
            item={item}
            onSaved={() => {
              toast.success("Changes saved.");
              void navigate({ to: "/wardrobe/$itemId", params: { itemId } });
            }}
            secondaryAction={
              <Button asChild variant="ghost">
                <Link to="/wardrobe/$itemId" params={{ itemId }}>
                  Cancel
                </Link>
              </Button>
            }
          />
        </>
      )}
    </ItemLoader>
  );
}
