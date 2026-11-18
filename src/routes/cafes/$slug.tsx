import { createFileRoute, notFound } from "@tanstack/react-router";

import { coffees } from "@/data/coffees";
import CoffeePage from "@/components/pages/Cafe/CafeIndividual";
import CoffeeNotFound from "@/components/pages/Cafe/CoffeeNotFound";

export const Route = createFileRoute("/cafes/$slug")({
  loader: ({ params }) => {
    const coffee = coffees.find((c) => c.slug === params.slug);
    if (!coffee) throw notFound();
    return { coffee };
  },
  component: CoffeePage,
  notFoundComponent: CoffeeNotFound,
});
