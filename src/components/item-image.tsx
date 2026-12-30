import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface ItemImageProps {
  src: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ItemImage({ src, alt, className, priority = false }: ItemImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt ? `${alt} (image unavailable)` : "Image unavailable"}
        className={cn("flex items-center justify-center bg-secondary", className)}
      >
        <ImageOff aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("bg-secondary object-cover", className)}
    />
  );
}
