import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { ConfirmDelete } from "@/components/confirm-delete";
import { ItemImage } from "@/components/item-image";
import { deleteOutfit, type Outfit } from "@/lib/outfits-data";

export function OutfitCard({ outfit, userId }: { outfit: Outfit; userId: string }) {
  const queryClient = useQueryClient();

  return (
    <article className="flex flex-col rounded-2xl bg-card p-5 shadow-soft">
      {outfit.items.length > 0 ? (
        <ul className="grid grid-cols-3 gap-2">
          {outfit.items.map((item) => (
            <li key={item.id} className="min-w-0">
              <Link
                to="/wardrobe/$itemId"
                params={{ itemId: item.id }}
                className="block text-xs hover:underline"
              >
                <ItemImage src={item.imageSrc} alt="" className="aspect-3/4 w-full rounded-lg" />
                <span className="mt-1.5 block truncate">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg bg-secondary p-6 text-sm">
          The items in this outfit are no longer in your wardrobe.
        </p>
      )}
      <h2 className="mt-5 text-2xl break-words">{outfit.name}</h2>
      {outfit.description && (
        <p className="mt-2 leading-relaxed break-words whitespace-pre-line text-muted-foreground">
          {outfit.description}
        </p>
      )}
      <div className="mt-auto -ml-4 pt-4">
        <ConfirmDelete
          label="Delete outfit"
          title={`Delete ${outfit.name}?`}
          description="The items stay in your wardrobe. This can't be undone."
          onConfirm={async () => {
            await deleteOutfit(outfit.id);
            await queryClient.invalidateQueries({ queryKey: ["outfits", userId] });
            toast.success("Outfit deleted.");
          }}
        />
      </div>
    </article>
  );
}
