import { describe, expect, it } from "vitest";

import { imageError, itemSchema, outfitSchema } from "@/lib/wardrobe";

const item = {
  name: "Silk blouse",
  category: "Tops",
  brand: "Arket",
  color: "Ivory",
  size: "M",
  season: "All Seasons",
  notes: "",
};

describe("wardrobe rules", () => {
  it("requires every item field except notes", () => {
    expect(itemSchema.safeParse(item).success).toBe(true);
    for (const field of ["name", "category", "brand", "color", "size", "season"]) {
      expect(itemSchema.safeParse({ ...item, [field]: " " }).success, field).toBe(false);
    }
  });

  it("requires an outfit to have a name and an item, but no description", () => {
    const outfit = { name: "Office", description: "", itemIds: ["a"] };
    expect(outfitSchema.safeParse(outfit).success).toBe(true);
    expect(outfitSchema.safeParse({ ...outfit, name: "" }).success).toBe(false);
    expect(outfitSchema.safeParse({ ...outfit, itemIds: [] }).success).toBe(false);
  });

  it("accepts only images", () => {
    expect(imageError({ type: "image/png", size: 1000 })).toBeNull();
    expect(imageError({ type: "application/pdf", size: 1000 })).not.toBeNull();
  });
});
