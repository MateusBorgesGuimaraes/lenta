import { useId } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { coffees } from "@/data/coffees";
import type { Farm } from "@/types";

export function FarmPanel({ farm }: { farm: Farm }) {
  const coffeesTitleId = useId();
  const farmCoffees = coffees.filter((c) => farm.coffeeSlugs.includes(c.slug));

  return (
    <div
      className={
        "border border-line bg-surface " +
        "lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain"
      }
    >
      <p role="status" className="sr-only">
        Fazenda selecionada: {farm.name}, {farm.city}, {farm.uf}
      </p>

      <div key={farm.id} className="animate-rise motion-reduce:animate-none">
        <div className="aspect-4/3 overflow-hidden border-b border-line">
          <img
            src={farm.photo}
            alt={farm.photoAlt}
            width={1200}
            height={900}
            decoding="async"
            className="size-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-7 md:p-9">
          <p className="label flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5" />
            {farm.city}, {farm.uf}
          </p>
          <h3 className="mt-3 text-balance text-3xl md:text-4xl">
            {farm.name}
          </h3>

          <dl className="mt-6 grid grid-cols-2 border-y border-line">
            <div className="min-w-0 border-r border-line py-4 pr-4">
              <dt className="label">Produtor</dt>
              <dd className="mt-1 font-medium wrap-break-word">
                {farm.producer}
              </dd>
            </div>
            <div className="min-w-0 py-4 pl-4 sm:pl-6">
              <dt className="label">Altitude</dt>
              <dd className="mt-1 font-medium wrap-break-word">
                {farm.altitude}
              </dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-4 text-pretty text-muted">
            {farm.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {farmCoffees.length > 0 && (
            <div className="mt-8">
              <h4 id={coffeesTitleId} className="label">
                Cafés desta fazenda
              </h4>
              <ul
                role="list"
                aria-labelledby={coffeesTitleId}
                className="mt-3 flex flex-wrap gap-2"
              >
                {farmCoffees.map((coffee) => (
                  <li key={coffee.slug}>
                    <Link
                      to="/cafes/$slug"
                      params={{ slug: coffee.slug }}
                      className="inline-flex min-h-11 items-center border border-ink/30 px-4 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
                    >
                      {coffee.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
