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
    <article
      className={
        "group relative flex h-full flex-col " +
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink"
      }
    >
      <div className="relative aspect-4/5 overflow-hidden border border-line bg-surface transition-colors duration-300 group-hover:border-accent motion-reduce:transition-none">
        <img
          src={image}
          alt={imageAlt}
          width={928}
          height={1152}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={hoverImage}
          alt=""
          width={928}
          height={1152}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-has-[a:focus-visible]:opacity-100 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="label">{line}</p>

        <h3 className="mt-2 text-balance text-2xl sm:text-3xl">
          <Link
            to="/cafes/$slug"
            params={{ slug }}
            className="outline-none after:absolute after:inset-0"
          >
            {name}
          </Link>
        </h3>

        <p className="mt-3 flex items-start gap-1.5 text-muted">
          <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
          <span>
            {origin}
            {altitude ? ` · ${altitude}` : ""}
          </span>
        </p>

        <ul role="list" className="mb-6 mt-4 flex flex-wrap gap-2">
          {notes.slice(0, 3).map((note) => (
            <li key={note} className="border border-line px-3 py-1 text-sm">
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-5">
          <RoastLevel level={roast} label={roastLabel} />
          <span
            aria-hidden="true"
            className="flex items-center gap-2 text-sm font-medium"
          >
            Ver café
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
          </span>
        </div>
      </div>
    </article>
  );
}
