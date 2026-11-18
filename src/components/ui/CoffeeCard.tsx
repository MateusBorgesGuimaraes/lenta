import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import type { Coffee } from "@/types";
import { RoastLevel } from "./RoastLevel";

export function CoffeeCard({ coffee }: { coffee: Coffee }) {
  const {
    slug,
    name,
    line,
    origin,
    altitude,
    notes,
    roast,
    roastLabel,
    image,
    imageAlt,
    hoverImage,
  } = coffee;

  return (
    <Link
      to="/cafes/$slug"
      params={{ slug }}
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-4/5 overflow-hidden border border-line bg-surface transition-colors duration-300 group-hover:border-accent">
        <img
          src={image}
          alt={imageAlt}
          width={928}
          height={1152}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={hoverImage}
          alt=""
          aria-hidden="true"
          width={928}
          height={1152}
          loading="lazy"
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="label">{line}</p>
        <h3 className="mt-2 text-3xl">{name}</h3>

        <p className="mt-3 flex items-center gap-1.5 text-muted">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {origin}
          {altitude ? ` · ${altitude}` : ""}
        </p>

        <ul className="mb-6 mt-4 flex flex-wrap gap-2">
          {notes.slice(0, 3).map((note) => (
            <li key={note} className="border border-line px-3 py-1 text-sm">
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
          <RoastLevel level={roast} label={roastLabel} />
          <span className="flex items-center gap-2 text-sm font-medium">
            Ver café
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
