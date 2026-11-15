import { ButtonLink } from "../ui/ButtonLink";

export default function Home() {
  return (
    <main>
      {/*HERO*/}
      <div className="relative h-screen w-full bg-[url(./assets/images/hero.jpg)] bg-cover bg-position-[center_10%] bg-no-repeat">
        <div className="pt-16 flex flex-col justify-center wrapper h-full">
          <h1 className="text-7xl text-amber-50">Café que leva tempo.</h1>
          <p className="text-lg text-amber-100 italic max-w-2xl text-pretty mt-4">
            “Torramos em pequenos lotes, em Minas Gerais, com grãos de
            produtores que a gente conhece pelo nome.”
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/" size="lg" onDark>
              Ver os cafés
            </ButtonLink>
            <ButtonLink to="/" size="lg" variant="outline" onDark>
              Conhecer as origens
            </ButtonLink>
          </div>
        </div>
      </div>

      {/*VALORES*/}
      <div className="h-48"></div>
    </main>
  );
}
