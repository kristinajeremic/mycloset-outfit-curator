import { supabase } from "@/integrations/supabase/client";
import { IMAGE_TYPES } from "@/lib/wardrobe";

const BUCKET = "clothing-images";
const SIGNED_URL_SECONDS = 60 * 60;
/** Refetch before the signed image links expire. */
export const IMAGE_STALE_MS = 45 * 60 * 1000;

export async function signImages(paths: string[]): Promise<Map<string, string>> {
  if (paths.length === 0) return new Map();
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrls([...new Set(paths)], SIGNED_URL_SECONDS);
  if (error) throw error;
  return new Map(
    data.flatMap((entry) =>
      entry.path && entry.signedUrl ? [[entry.path, entry.signedUrl] as const] : [],
    ),
  );
}

export async function uploadImage(userId: string, file: File): Promise<string> {
  const path = `${userId}/${crypto.randomUUID()}.${IMAGE_TYPES[file.type] ?? "jpg"}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type });
  if (error) throw error;
  return path;
}

/** Best effort: a leftover private file must not fail the change the user made. */
export async function removeImage(path: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) console.error("Could not remove clothing image", error);
}
