import { infiniteQueryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import { IMAGE_STALE_MS, signImages } from "@/lib/images";
import type { OutfitValues } from "@/lib/wardrobe";

const PAGE_SIZE = 12;

export interface Outfit {
  id: string;
  name: string;
  description: string | null;
  items: { id: string; name: string; imageSrc: string | null }[];
}

export const outfitsQuery = (userId: string) =>
  infiniteQueryOptions({
    queryKey: ["outfits", userId],
    staleTime: IMAGE_STALE_MS,
    initialPageParam: 0,
    queryFn: async ({ pageParam }): Promise<Outfit[]> => {
      const { data, error } = await supabase
        .from("outfits")
        .select("id, name, description, outfit_items(wardrobe_items(id, name, image_url))")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(pageParam, pageParam + PAGE_SIZE - 1);
      if (error) throw error;
      const outfits = data.map(({ outfit_items, ...outfit }) => ({
        ...outfit,
        items: outfit_items.flatMap((link) => (link.wardrobe_items ? [link.wardrobe_items] : [])),
      }));
      const images = await signImages(
        outfits.flatMap((outfit) => outfit.items.map((item) => item.image_url)),
      );
      return outfits.map((outfit) => ({
        ...outfit,
        items: outfit.items.map(({ image_url, ...item }) => ({
          ...item,
          imageSrc: images.get(image_url) ?? null,
        })),
      }));
    },
    getNextPageParam: (last, pages) =>
      last.length < PAGE_SIZE ? undefined : pages.reduce((sum, page) => sum + page.length, 0),
  });

export async function createOutfit(values: OutfitValues) {
  const { error } = await supabase.rpc("create_outfit", {
    p_name: values.name,
    p_description: values.description,
    p_item_ids: values.itemIds,
  });
  if (error) throw error;
}

export async function deleteOutfit(id: string) {
  const { error } = await supabase.from("outfits").delete().eq("id", id).select("id").single();
  if (error) throw error;
}
