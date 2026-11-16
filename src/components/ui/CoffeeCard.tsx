import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Coffee } from "@/types";

function RoastLevel({ level, label }: { level: number; label: string }) {
  return (
    <span className="flex items-center gap-2 text-sm text-muted">
      <span
        role="img"
        aria-label={`${label}, nível ${level} de 5`}
        className="flex gap-1"
      >
        {Array.from({ length: 5 }, (_, i) => (
          <i
            key={i}
            className={cn(
              "size-2.5 rounded-full border border-accent-dark",
              i < level && "bg-accent-dark",
            )}
          />
        ))}
      </span>
      {label}
    </span>
  );
}

export function CoffeeCard({ coffee }: { coffee: Coffee }) {
  const {
    slug,
    name,
    line,
    origin,
    notes,
    roast,
    roastLabel,
    image,
    imageAlt,
  } = coffee;

  return (
    <Link
      to="/cafes/$slug"
      params={{ slug }}
      className="group flex h-full flex-col"
    >
      <div className="aspect-4/5 overflow-hidden border border-line bg-surface transition-colors duration-300 group-hover:border-accent">
        <img
          src={image}
          alt={imageAlt}
          width={928}
          height={1152}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <p className="label">{line}</p>
        <h3 className="mt-2 text-3xl">{name}</h3>

        <p className="mt-3 flex items-center gap-1.5 text-muted">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {origin}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {notes.map((note) => (
            <li key={note} className="border border-line px-3 py-1 text-sm">
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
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
