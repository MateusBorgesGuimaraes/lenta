import { Link } from "@tanstack/react-router";
import { featuredCoffees } from "@/data/coffees";
import { CoffeeCard } from "@/components/ui/CoffeeCard";

export const FeaturedCoffees = () => {
  return (
    <section className="py-24">
      <div className="wrapper px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl">Cafés em destaque</h2>
            <p className="mt-4 max-w-[34ch] text-pretty text-muted">
              Lotes pequenos, torrados toda semana e enviados em até 3 dias.
            </p>
          </div>

          <Link
            to="/cafes"
            className="font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-dark"
          >
            Ver todos os cafés
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCoffees.map((coffee) => (
            <li key={coffee.slug}>
              <CoffeeCard coffee={coffee} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
