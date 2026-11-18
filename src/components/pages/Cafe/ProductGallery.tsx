import { useState } from "react";
import { cn } from "@/lib/utils";

interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <div className="relative aspect-4/5 overflow-hidden border border-line bg-surface">
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={928}
            height={1152}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none",
              i === current ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, i) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-pressed={i === current}
              aria-label={`Mostrar: ${image.label}`}
              className={cn(
                "block aspect-4/5 w-full overflow-hidden border-2 transition-colors duration-200",
                i === current
                  ? "border-accent"
                  : "border-line hover:border-accent/50",
              )}
            >
              <img src={image.src} alt="" className="size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
