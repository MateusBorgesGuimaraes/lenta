import { ButtonLink } from "@/components/ui/ButtonLink";

export default function CoffeeNotFound() {
  return (
    <main className="wrapper px-6 pb-32 pt-40 text-center">
      <h1 className="text-5xl md:text-6xl">Café não encontrado</h1>
      <p className="mx-auto mt-5 max-w-[40ch] text-muted">
        Esse café não está na nossa lista. Veja os que estão disponíveis.
      </p>
      <div className="mt-10">
        <ButtonLink to="/cafes">Ver todos os cafés</ButtonLink>
      </div>
    </main>
  );
}
