import { ImagePlus } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { cn } from "@/lib/utils";
import { IMAGE_TYPES } from "@/lib/wardrobe";

interface ImageFieldProps {
  file: File | null;
  currentSrc: string | null;
  error: string | null;
  onSelect: (file: File) => void;
}

export function ImageField({ file, currentSrc, error, onSelect }: ImageFieldProps) {
  const id = useId();
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const src = (file && preview) ?? currentSrc;
  return (
    <div>
      <input
        id={id}
        type="file"
        accept={Object.keys(IMAGE_TYPES).join(",")}
        aria-label="Image"
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-hint`}
        className="peer sr-only"
        onChange={(event) => {
          const selected = event.target.files?.[0];
          if (selected) onSelect(selected);
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          "relative flex aspect-4/5 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-input bg-secondary text-center peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
          error && "border-destructive",
        )}
      >
        {src ? (
          <>
            <img
              src={src}
              alt="Selected item"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute bottom-4 rounded-full bg-background px-5 py-2.5 text-sm font-medium">
              Change image
            </span>
          </>
        ) : (
          <>
            <ImagePlus className="size-7" strokeWidth={1.5} aria-hidden="true" />
            <span className="mt-3 font-medium">Upload an image</span>
          </>
        )}
      </label>
      <p
        id={`${id}-hint`}
        {...(error ? { role: "alert" } : {})}
        className={cn("mt-3 text-sm", error ? "text-destructive" : "text-muted-foreground")}
      >
        {error ?? "JPG, PNG or WebP, up to 10 MB."}
      </p>
    </div>
  );
}
