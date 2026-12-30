import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { FilterBar } from "@/components/filter-bar";
import { ItemCard } from "@/components/item-card";
import {
  CARD_GRID,
  ErrorState,
  GridSkeleton,
  MessageState,
  PageHeading,
} from "@/components/page-states";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/page-meta";
import { parseFilters } from "@/lib/wardrobe";
import { itemsQuery } from "@/lib/wardrobe-data";

export const Route = createFileRoute("/_authenticated/wardrobe/")({
  validateSearch: parseFilters,
  head: () => pageMeta("My Wardrobe", "Browse your clothing items.", { private: true }),
  component: Wardrobe,
});

function Wardrobe() {
  const { userId } = Route.useRouteContext();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const items = useInfiniteQuery(itemsQuery(userId, filters));
  const list = items.data?.pages.flat() ?? [];
  const filtered = Object.keys(filters).length > 0;
  const isEmpty = items.isSuccess && !items.isPlaceholderData && list.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
      <PageHeading title="My Wardrobe">
        <Button asChild>
          <Link to="/add-item">Add Item</Link>
        </Button>
      </PageHeading>
      {(filtered || !isEmpty) && (
        <div className="mt-10">
          <FilterBar
            filters={filters}
            onChange={(patch) =>
              void navigate({
                to: ".",
                search: (previous) => parseFilters({ ...previous, ...patch }),
                replace: true,
              })
            }
          />
        </div>
      )}
      <div className="mt-8" aria-busy={items.isFetching}>
        {items.isPending ? (
          <GridSkeleton label="Loading your wardrobe" />
        ) : items.isError ? (
          <ErrorState text="We couldn't load your wardrobe." onRetry={() => void items.refetch()} />
        ) : isEmpty && filtered ? (
          <MessageState
            title="No matches"
            text="Try another name, or clear the filters to see everything."
          />
        ) : isEmpty ? (
          <MessageState
            title="Your wardrobe is empty"
            text="Add your first piece with a photo and a few details."
          >
            <Button asChild>
              <Link to="/add-item">Add your first item</Link>
            </Button>
          </MessageState>
        ) : (
          <div className={CARD_GRID}>
            {list.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
        {items.hasNextPage && (
          <div className="mt-10 text-center">
            <Button
              variant="outline"
              disabled={items.isFetchingNextPage}
              onClick={() => void items.fetchNextPage()}
            >
              {items.isFetchingNextPage ? "Loading…" : "Show more"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
