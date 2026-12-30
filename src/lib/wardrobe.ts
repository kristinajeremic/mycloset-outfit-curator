import { z } from "zod";

export const CATEGORIES = [
  "Tops",
  "Bottoms",
  "Dresses",
  "Jackets",
  "Shoes",
  "Accessories",
] as const;
export const SEASONS = ["Spring", "Summer", "Autumn", "Winter", "All Seasons"] as const;

const required = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

export const itemSchema = z.object({
  name: required("Item name", 100),
  category: z.enum(CATEGORIES, { error: "Choose a category." }),
  brand: required("Brand", 100),
  color: required("Color", 50),
  size: required("Size", 30),
  season: z.enum(SEASONS, { error: "Choose a season." }),
  notes: z.string().trim().max(1000, "Notes must be 1000 characters or fewer."),
});
export type ItemValues = z.infer<typeof itemSchema>;

export const outfitSchema = z.object({
  name: required("Outfit name", 100),
  description: z.string().trim().max(500, "Description must be 500 characters or fewer."),
  itemIds: z.array(z.string()).min(1, "Select at least one item."),
});
export type OutfitValues = z.infer<typeof outfitSchema>;

export const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export function imageError(file: { type: string; size: number }): string | null {
  if (!(file.type in IMAGE_TYPES)) return "Choose a JPG, PNG or WebP image.";
  if (file.size > MAX_IMAGE_BYTES) return "Choose an image smaller than 10 MB.";
  return null;
}

export interface WardrobeFilters {
  q?: string;
  category?: string;
  season?: string;
}

/** Keeps only usable filters, so unknown values in the address are ignored. */
export function parseFilters(search: Record<string, unknown>): WardrobeFilters {
  const q = search["q"];
  const category = CATEGORIES.find((value) => value === search["category"]);
  const season = SEASONS.find((value) => value === search["season"]);
  return {
    ...(typeof q === "string" && q.trim() ? { q: q.slice(0, 100) } : {}),
    ...(category ? { category } : {}),
    ...(season ? { season } : {}),
  };
}
