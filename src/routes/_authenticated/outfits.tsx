import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { OutfitCard } from "@/components/outfit-card";
import { OutfitForm } from "@/components/outfit-form";
import { ErrorState, GridSkeleton, MessageState, PageHeading } from "@/components/page-states";
import { Button } from "@/components/ui/button";
import { outfitsQuery } from "@/lib/outfits-data";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/_authenticated/outfits")({
  head: () => pageMeta("My Outfits", "Create and browse your outfits.", { private: true }),
  component: Outfits,
});

function Outfits() {
  const { userId } = Route.useRouteContext();
  const [creating, setCreating] = useState(false);
  const outfits = useInfiniteQuery(outfitsQuery(userId));
  const list = outfits.data?.pages.flat() ?? [];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
      <PageHeading title="My Outfits">
        {!creating && <Button onClick={() => setCreating(true)}>Create Outfit</Button>}
      </PageHeading>
      {creating && (
        <div className="mt-10">
          <OutfitForm userId={userId} onClose={() => setCreating(false)} />
        </div>
      )}
      <div className="mt-10">
        {outfits.isPending ? (
          <GridSkeleton label="Loading your outfits" />
        ) : outfits.isError ? (
          <ErrorState
            text="We couldn't load your outfits."
            onRetry={() => void outfits.refetch()}
          />
        ) : list.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((outfit) => (
              <OutfitCard key={outfit.id} outfit={outfit} userId={userId} />
            ))}
          </div>
        ) : (
          !creating && (
            <MessageState
              title="No outfits yet"
              text="Combine pieces from your wardrobe and save the looks you love."
            />
          )
        )}
        {outfits.hasNextPage && (
          <div className="mt-10 text-center">
            <Button
              variant="outline"
              disabled={outfits.isFetchingNextPage}
              onClick={() => void outfits.fetchNextPage()}
            >
              Show more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
