import { Link } from "@tanstack/react-router";

import { ItemImage } from "@/components/item-image";
import { Button } from "@/components/ui/button";
import type { WardrobeItem } from "@/lib/wardrobe-data";

export function ItemCard({ item }: { item: WardrobeItem }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft">
      <ItemImage src={item.imageSrc} alt={item.name} className="aspect-4/5 w-full" />
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl leading-snug break-words">{item.name}</h2>
        <dl className="mt-3 mb-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Category</dt>
          <dd>{item.category}</dd>
          <dt className="text-muted-foreground">Brand</dt>
          <dd className="truncate">{item.brand}</dd>
          <dt className="text-muted-foreground">Color</dt>
          <dd className="truncate">{item.color}</dd>
        </dl>
        <Button asChild variant="outline" className="mt-auto w-full">
          <Link
            to="/wardrobe/$itemId"
            params={{ itemId: item.id }}
            aria-label={`View Details of ${item.name}`}
          >
            View Details
          </Link>
        </Button>
      </div>
    </article>
  );
}
