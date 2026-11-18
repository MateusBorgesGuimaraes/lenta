import type { Coffee } from "@/types";

export const FILTERS = [
  { value: "todos", label: "Todos" },
  { value: "claro", label: "Torra clara" },
  { value: "media", label: "Torra média" },
  { value: "escura", label: "Torra escura" },
  { value: "descafeinado", label: "Descafeinado" },
] as const;

export const SORTS = [
  { value: "destaque", label: "Em destaque" },
  { value: "intensidade", label: "Mais intenso" },
  { value: "suave", label: "Mais suave" },
  { value: "nome", label: "Nome (A–Z)" },
] as const;

export type CoffeeFilter = (typeof FILTERS)[number]["value"];
export type CoffeeSort = (typeof SORTS)[number]["value"];

export const isFilter = (v: unknown): v is CoffeeFilter =>
  FILTERS.some((f) => f.value === v);

export const isSort = (v: unknown): v is CoffeeSort =>
  SORTS.some((s) => s.value === v);

const matchers: Record<CoffeeFilter, (c: Coffee) => boolean> = {
  todos: () => true,
  claro: (c) => c.roast <= 2,
  media: (c) => c.roast === 3,
  escura: (c) => c.roast >= 4,
  descafeinado: (c) => c.decaf === true,
};

const sorters: Record<CoffeeSort, (a: Coffee, b: Coffee) => number> = {
  destaque: () => 0,
  intensidade: (a, b) => b.roast - a.roast,
  suave: (a, b) => a.roast - b.roast,
  nome: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
};

export const countByFilter = (list: Coffee[], filter: CoffeeFilter) =>
  list.filter(matchers[filter]).length;

export const filterAndSort = (
  list: Coffee[],
  filter: CoffeeFilter,
  sort: CoffeeSort,
) => list.filter(matchers[filter]).sort(sorters[sort]);
