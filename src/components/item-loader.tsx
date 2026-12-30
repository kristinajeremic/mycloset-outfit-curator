import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ErrorState, MessageState } from "@/components/page-states";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { itemQuery, type WardrobeItem } from "@/lib/wardrobe-data";

interface ItemLoaderProps {
  userId: string;
  itemId: string;
  children: (item: WardrobeItem) => ReactNode;
}

/** Loads one item and covers its loading, error and not-found states. */
export function ItemLoader({ userId, itemId, children }: ItemLoaderProps) {
  const item = useQuery(itemQuery(userId, itemId));

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-16">
      {item.isPending ? (
        <div role="status" aria-label="Loading item" className="grid gap-10 md:grid-cols-2">
          <Skeleton className="aspect-4/5 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      ) : item.isError ? (
        <ErrorState text="We couldn't load this item." onRetry={() => void item.refetch()} />
      ) : item.data ? (
        children(item.data)
      ) : (
        <MessageState title="Item not found" text="It may have been deleted from your wardrobe.">
          <Button asChild>
            <Link to="/wardrobe">Back to Wardrobe</Link>
          </Button>
        </MessageState>
      )}
    </div>
  );
}
