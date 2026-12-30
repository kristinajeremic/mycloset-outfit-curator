import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Pencil } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDelete } from "@/components/confirm-delete";
import { ItemImage } from "@/components/item-image";
import { ItemLoader } from "@/components/item-loader";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/page-meta";
import { deleteItem, type WardrobeItem } from "@/lib/wardrobe-data";

export const Route = createFileRoute("/_authenticated/wardrobe/$itemId/")({
  head: () => pageMeta("Item Details", "Details of a clothing item.", { private: true }),
  component: ItemDetails,
});

function ItemDetails() {
  const { userId } = Route.useRouteContext();
  const { itemId } = Route.useParams();
  return (
    <ItemLoader userId={userId} itemId={itemId}>
      {(item) => <Details item={item} userId={userId} />}
    </ItemLoader>
  );
}

function Details({ item, userId }: { item: WardrobeItem; userId: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const facts = [
    ["Category", item.category],
    ["Brand", item.brand],
    ["Color", item.color],
    ["Size", item.size],
    ["Season", item.season],
    [
      "Added",
      new Date(item.created_at).toLocaleDateString("en", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    ],
  ] as const;

  const remove = async () => {
    await deleteItem(item);
    toast.success("Item deleted.");
    await navigate({ to: "/wardrobe" });
    queryClient.removeQueries({ queryKey: ["wardrobe", userId, "item", item.id] });
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["wardrobe", userId] }),
      queryClient.invalidateQueries({ queryKey: ["outfits", userId] }),
    ]);
  };

  return (
    <>
      <Button asChild variant="ghost" className="-ml-4">
        <Link to="/wardrobe">
          <ArrowLeft aria-hidden="true" />
          Back to Wardrobe
        </Link>
      </Button>
      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-14">
        <ItemImage
          src={item.imageSrc}
          alt={item.name}
          priority
          className="aspect-4/5 w-full rounded-2xl shadow-soft"
        />
        <div className="min-w-0">
          <h1 className="text-4xl leading-tight break-words lg:text-5xl">{item.name}</h1>
          <dl className="mt-8 divide-y border-y">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] py-3.5">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="break-words">{value}</dd>
              </div>
            ))}
          </dl>
          {item.notes && (
            <div className="mt-8">
              <h2 className="text-2xl">Notes</h2>
              <p className="mt-2 leading-relaxed break-words whitespace-pre-line">{item.notes}</p>
            </div>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/wardrobe/$itemId/edit" params={{ itemId: item.id }}>
                <Pencil aria-hidden="true" />
                Edit Item
              </Link>
            </Button>
            <ConfirmDelete
              label="Delete Item"
              title={`Delete ${item.name}?`}
              description="It will also be removed from any outfits that use it. This can't be undone."
              onConfirm={remove}
            />
          </div>
        </div>
      </div>
    </>
  );
}
