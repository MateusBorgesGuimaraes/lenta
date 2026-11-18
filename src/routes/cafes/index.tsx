import CafesPage from "@/components/pages/Cafe/Cafes";
import {
  isFilter,
  isSort,
  type CoffeeFilter,
  type CoffeeSort,
} from "@/lib/coffee-list";
import { createFileRoute } from "@tanstack/react-router";

export interface CafesSearch {
  filtro?: CoffeeFilter;
  ordem?: CoffeeSort;
}

export const Route = createFileRoute("/cafes/")({
  validateSearch: (search: Record<string, unknown>): CafesSearch => ({
    filtro: isFilter(search.filtro) ? search.filtro : undefined,
    ordem: isSort(search.ordem) ? search.ordem : undefined,
  }),
  component: CafesPage,
});
