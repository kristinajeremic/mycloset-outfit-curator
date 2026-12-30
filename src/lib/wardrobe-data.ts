import { infiniteQueryOptions, keepPreviousData, queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { IMAGE_STALE_MS, removeImage, signImages, uploadImage } from "@/lib/images";
import type { ItemValues, WardrobeFilters } from "@/lib/wardrobe";

const PAGE_SIZE = 24;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export type WardrobeItem = Tables<"wardrobe_items"> & { imageSrc: string | null };

export const itemsQuery = (userId: string, filters: WardrobeFilters) =>
  infiniteQueryOptions({
    queryKey: ["wardrobe", userId, "list", filters],
    staleTime: IMAGE_STALE_MS,
    placeholderData: keepPreviousData,
    initialPageParam: 0,
    queryFn: async ({ pageParam }): Promise<WardrobeItem[]> => {
      let query = supabase.from("wardrobe_items").select("*").eq("user_id", userId);
      if (filters.q)
        query = query.ilike("name", `%${filters.q.trim().replace(/[\\%_]/g, "\\$&")}%`);
      if (filters.category) query = query.eq("category", filters.category);
      if (filters.season) query = query.eq("season", filters.season);
      const { data, error } = await query
        .order("created_at", { ascending: false })
        .order("id")
        .range(pageParam, pageParam + PAGE_SIZE - 1);
      if (error) throw error;
      const images = await signImages(data.map((item) => item.image_url));
      return data.map((item) => ({ ...item, imageSrc: images.get(item.image_url) ?? null }));
    },
    getNextPageParam: (last, pages) =>
      last.length < PAGE_SIZE ? undefined : pages.reduce((sum, page) => sum + page.length, 0),
  });

/** Resolves to null when the item does not exist or belongs to someone else. */
export const itemQuery = (userId: string, itemId: string) =>
  queryOptions({
    queryKey: ["wardrobe", userId, "item", itemId],
    staleTime: IMAGE_STALE_MS,
    queryFn: async (): Promise<WardrobeItem | null> => {
      if (!UUID.test(itemId)) return null;
      const { data, error } = await supabase
        .from("wardrobe_items")
        .select("*")
        .eq("id", itemId)
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const images = await signImages([data.image_url]);
      return { ...data, imageSrc: images.get(data.image_url) ?? null };
    },
  });

interface SaveItemInput {
  userId: string;
  values: ItemValues;
  file: File | null;
  existing?: WardrobeItem;
}

export async function saveItem({ userId, values, file, existing }: SaveItemInput) {
  const uploaded = file ? await uploadImage(userId, file) : null;
  const image_url = uploaded ?? existing?.image_url;
  if (!image_url) throw new Error("An image is required");

  const row = { ...values, notes: values.notes || null, image_url };
  const { error } = existing
    ? await supabase.from("wardrobe_items").update(row).eq("id", existing.id).select("id").single()
    : await supabase.from("wardrobe_items").insert({ ...row, user_id: userId });
  if (error) {
    if (uploaded) await removeImage(uploaded);
    throw error;
  }
  if (uploaded && existing) await removeImage(existing.image_url);
}

export async function deleteItem(item: WardrobeItem) {
  const { error } = await supabase
    .from("wardrobe_items")
    .delete()
    .eq("id", item.id)
    .select("id")
    .single();
  if (error) throw error;
  await removeImage(item.image_url);
}
