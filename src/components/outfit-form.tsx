import { zodResolver } from "@hookform/resolvers/zod";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { FilterBar } from "@/components/filter-bar";
import { FormField } from "@/components/form-field";
import { ItemImage } from "@/components/item-image";
import { ErrorState, MessageState } from "@/components/page-states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createOutfit } from "@/lib/outfits-data";
import { cn } from "@/lib/utils";
import {
  outfitSchema,
  parseFilters,
  type OutfitValues,
  type WardrobeFilters,
} from "@/lib/wardrobe";
import { itemsQuery } from "@/lib/wardrobe-data";

export function OutfitForm({ userId, onClose }: { userId: string; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<WardrobeFilters>({});
  const items = useInfiniteQuery(itemsQuery(userId, filters));
  const form = useForm<OutfitValues>({
    resolver: zodResolver(outfitSchema),
    defaultValues: { name: "", description: "", itemIds: [] },
  });
  const { errors, isSubmitted } = form.formState;
  const selected = form.watch("itemIds");

  const save = useMutation({
    mutationFn: createOutfit,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["outfits", userId] });
      toast.success("Outfit saved.");
      onClose();
    },
    onError: (error) => console.error("Could not save outfit", error),
  });

  const toggle = (id: string) =>
    form.setValue(
      "itemIds",
      selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id],
      { shouldValidate: isSubmitted },
    );

  const list = items.data?.pages.flat() ?? [];
  const filtered = Object.keys(filters).length > 0;

  if (items.isSuccess && list.length === 0 && !filtered) {
    return (
      <MessageState
        title="Add some clothes first"
        text="Outfits are made from items in your wardrobe."
      >
        <Button asChild>
          <Link to="/add-item">Add Item</Link>
        </Button>
      </MessageState>
    );
  }

  return (
    <form
      noValidate
      aria-label="New outfit"
      onSubmit={(event) => void form.handleSubmit((values) => save.mutate(values))(event)}
      className="rounded-2xl bg-card p-5 shadow-soft sm:p-8"
    >
      <h2 className="text-3xl">New outfit</h2>
      <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
        <FormField label="Outfit name" error={errors.name?.message}>
          {(props) => <Input {...props} maxLength={100} {...form.register("name")} />}
        </FormField>
        <FormField label="Description" optional error={errors.description?.message}>
          {(props) => (
            <Textarea {...props} rows={2} maxLength={500} {...form.register("description")} />
          )}
        </FormField>
      </div>

      <fieldset className="mt-8 min-w-0">
        <legend className="mb-4 font-medium">
          Choose items{" "}
          <span className="font-normal text-muted-foreground" aria-live="polite">
            ({selected.length} selected)
          </span>
        </legend>
        <FilterBar
          filters={filters}
          onChange={(patch) => setFilters((previous) => parseFilters({ ...previous, ...patch }))}
        />
        <div className="mt-6">
          {items.isPending ? (
            <p role="status">Loading your items…</p>
          ) : items.isError ? (
            <ErrorState text="We couldn't load your items." onRetry={() => void items.refetch()} />
          ) : list.length === 0 ? (
            <p className="text-muted-foreground">No items match these filters.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {list.map((item) => {
                const isSelected = selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggle(item.id)}
                    className={cn(
                      "relative cursor-pointer overflow-hidden rounded-xl border-2 bg-background text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden",
                      isSelected ? "border-primary" : "border-transparent",
                    )}
                  >
                    <ItemImage src={item.imageSrc} alt="" className="aspect-square w-full" />
                    <span className="block truncate px-3 py-2.5 text-sm">{item.name}</span>
                    {isSelected && (
                      <span className="absolute top-2 right-2 rounded-full bg-primary p-1.5 text-primary-foreground">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
          {items.hasNextPage && (
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              disabled={items.isFetchingNextPage}
              onClick={() => void items.fetchNextPage()}
            >
              Show more items
            </Button>
          )}
        </div>
        {errors.itemIds && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {errors.itemIds.message}
          </p>
        )}
      </fieldset>

      {save.isError && (
        <p role="alert" className="mt-6 text-sm text-destructive">
          We couldn't save this outfit. Check your connection and try again.
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending}>
          {save.isPending ? "Saving…" : "Save Outfit"}
        </Button>
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
