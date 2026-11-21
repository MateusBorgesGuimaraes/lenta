import { Link } from "@tanstack/react-router";
import { featuredCoffees } from "@/data/coffees";
import { CoffeeCard } from "@/components/ui/CoffeeCard";

export const FeaturedCoffees = () => {
  return (
    <section aria-labelledby="featured-title" className="py-16 md:py-24">
      <div className="wrapper px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 md:mb-14">
          <div>
            <h2
              id="featured-title"
              className="text-balance text-3xl sm:text-4xl md:text-5xl"
            >
              Cafés em destaque
            </h2>
            <p className="mt-4 max-w-[34ch] text-pretty text-muted">
              Lotes pequenos, torrados toda semana e enviados em até 3 dias.
            </p>
          </div>

          <Link
            to="/cafes"
            className="py-2 font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
          >
            Ver todos os cafés
          </Link>
        </div>

        <ul
          role="list"
          className={
            "-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 py-2 pb-4 " +
            "scrollbar-thin [scrollbar-color:var(--color-accent-dark)_transparent] " +
            "sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 sm:overflow-visible sm:p-0 " +
            "lg:grid-cols-3 lg:gap-x-10"
          }
        >
          {featuredCoffees.map((coffee) => (
            <li
              key={coffee.slug}
              className="w-[78%] max-w-80 shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
            >
              <CoffeeCard coffee={coffee} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
