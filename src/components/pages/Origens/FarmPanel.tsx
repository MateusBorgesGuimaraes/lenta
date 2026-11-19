import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { coffees } from "@/data/coffees";
import type { Farm } from "@/types";

export function FarmPanel({ farm }: { farm: Farm }) {
  const farmCoffees = coffees.filter((c) => farm.coffeeSlugs.includes(c.slug));

  return (
    <aside
      aria-live="polite"
      className="border border-line bg-surface lg:sticky lg:top-28 lg:self-start"
    >
      <div key={farm.id} className="animate-rise motion-reduce:animate-none">
        <div className="aspect-4/3 overflow-hidden border-b border-line">
          <img
            src={farm.photo}
            alt={farm.photoAlt}
            width={1200}
            height={900}
            className="size-full object-cover"
          />
        </div>

        <div className="p-7 md:p-9">
          <p className="label flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5" />
            {farm.city}, {farm.uf}
          </p>
          <h3 className="mt-3 text-3xl md:text-4xl">{farm.name}</h3>

          <dl className="mt-6 grid grid-cols-2 border-y border-line">
            <div className="border-r border-line py-4 pr-4">
              <dt className="label">Produtor</dt>
              <dd className="mt-1 font-medium">{farm.producer}</dd>
            </div>
            <div className="py-4 pl-6">
              <dt className="label">Altitude</dt>
              <dd className="mt-1 font-medium">{farm.altitude}</dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-4 text-pretty text-muted">
            <p>{farm.story[0]}</p>
            <p>{farm.story[1]}</p>
          </div>

          {farmCoffees.length > 0 && (
            <div className="mt-8">
              <p className="label">Cafés desta fazenda</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {farmCoffees.map((coffee) => (
                  <li key={coffee.slug}>
                    <Link
                      to="/cafes/$slug"
                      params={{ slug: coffee.slug }}
                      className="inline-block border border-ink/30 px-4 py-1.5 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent-dark"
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
    </aside>
  );
}
