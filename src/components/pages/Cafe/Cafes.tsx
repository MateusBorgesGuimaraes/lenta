import { coffees } from "@/data/coffees";
import {
  countByFilter,
  filterAndSort,
  FILTERS,
  isSort,
  SORTS,
} from "@/lib/coffee-list";
import { Route, type CafesSearch } from "@/routes/cafes/";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CoffeeCard } from "../../ui/CoffeeCard";

export default function CafesPage() {
  const { filtro = "todos", ordem = "destaque" } = Route.useSearch();
  const navigate = Route.useNavigate();

  const items = filterAndSort(coffees, filtro, ordem);

  const update = (patch: CafesSearch) =>
    navigate({
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });

  return (
    <main className="pb-24 pt-32 md:pt-40">
      <div className="wrapper px-6">
        <header>
          <h1 className="text-5xl md:text-7xl">
            Nossos cafés
            <span className="ml-3 align-top font-sans text-base font-medium text-muted md:text-xl">
              ({String(coffees.length).padStart(2, "0")})
            </span>
          </h1>
          <p className="mt-6 max-w-[42ch] text-pretty text-lg text-muted">
            Oito cafés, oito jeitos de acordar. Todos torrados em pequenos lotes
            e enviados em até 3 dias.
          </p>
        </header>

        <div className="mt-12 flex flex-col gap-6 border-y border-line py-5 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Filtrar cafés">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {FILTERS.map(({ value, label }) => {
                const active = filtro === value;
                return (
                  <li key={value}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        update({
                          filtro: value === "todos" ? undefined : value,
                        })
                      }
                      className={cn(
                        "py-1 font-medium decoration-2 underline-offset-1 transition-colors duration-200",
                        active
                          ? "text-ink underline decoration-accent"
                          : "text-muted hover:text-ink hover:underline hover:decoration-accent/40",
                      )}
                    >
                      {label}
                      <span className="ml-1.5 text-xs text-muted">
                        {countByFilter(coffees, value)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <label htmlFor="ordem" className="label">
              Ordenar
            </label>
            <div className="relative">
              <select
                id="ordem"
                value={ordem}
                onChange={(e) => {
                  const value = e.target.value;
                  update({
                    ordem:
                      isSort(value) && value !== "destaque" ? value : undefined,
                  });
                }}
                className="appearance-none border border-line bg-transparent py-2.5 pl-4 pr-10 text-sm font-medium focus:border-accent focus:outline-none"
              >
                {SORTS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        <p aria-live="polite" className="mt-6 text-sm text-muted">
          Mostrando {items.length} de {coffees.length}
        </p>

        <ul
          key={`${filtro}-${ordem}`}
          className="mt-8 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((coffee, i) => (
            <li
              key={coffee.slug}
              className="animate-rise motion-reduce:animate-none"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <CoffeeCard coffee={coffee} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
