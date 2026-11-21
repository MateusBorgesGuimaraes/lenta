import { ButtonLink } from "@/components/ui/ButtonLink";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh w-full bg-[url(./assets/images/hero.jpg)] bg-cover bg-position-[center_10%] bg-no-repeat"
    >
      <div className="wrapper flex w-full flex-col justify-center px-6 py-28">
        <h1
          id="hero-title"
          className="text-balance text-5xl text-amber-50 sm:text-6xl lg:text-7xl"
        >
          Café que leva tempo.
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base italic text-amber-100 sm:text-lg md:text-xl">
          “Torramos em pequenos lotes, em Minas Gerais, com grãos de produtores
          que a gente conhece pelo nome.”
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
          <ButtonLink to="/cafes" size="lg" onDark className="w-full sm:w-auto">
            Ver os cafés
          </ButtonLink>
          <ButtonLink
            to="/origens"
            size="lg"
            variant="outline"
            onDark
            className="w-full sm:w-auto"
          >
            Conhecer as origens
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};
