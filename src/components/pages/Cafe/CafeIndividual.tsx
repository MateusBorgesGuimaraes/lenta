import { coffeeDetails } from "@/data/coffee-details";
import { coffees } from "@/data/coffees";
import { Route } from "@/routes/cafes/$slug";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { ProductGallery } from "./ProductGallery";
import { RoastLevel } from "@/components/ui/RoastLevel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SensoryProfile } from "./SensoryProfile";
import Spec from "./Spec";
import { brewGuide } from "@/lib/brew";
import { CoffeeCard } from "@/components/ui/CoffeeCard";

export default function CoffeePage() {
  const { coffee } = Route.useLoaderData();
  const details = coffeeDetails[coffee.slug];

  const related = coffees
    .filter((c) => c.slug !== coffee.slug)
    .sort(
      (a, b) =>
        Math.abs(a.roast - coffee.roast) - Math.abs(b.roast - coffee.roast),
    )
    .slice(0, 3);

  const origin = coffee.altitude
    ? `${coffee.origin} · ${coffee.altitude}`
    : coffee.origin;

  return (
    <main className="pb-24 pt-28 md:pt-36">
      {/* topo */}
      <div className="wrapper px-6">
        <Link
          to="/cafes"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Todos os cafés
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <ProductGallery
            images={[
              { src: coffee.image, alt: coffee.imageAlt, label: "embalagem" },
              {
                src: coffee.hoverImage,
                alt: `Embalagem aberta do café ${coffee.name}, com grãos e ingredientes que lembram as notas`,
                label: "notas sensoriais",
              },
            ]}
          />

          <div className="lg:pt-2">
            <p className="label">{coffee.line}</p>
            <h1 className="mt-3 text-5xl md:text-7xl">{coffee.name}</h1>

            <p className="mt-5 flex items-center gap-1.5 text-lg text-muted">
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
              {origin}
            </p>

            {details && (
              <p className="mt-8 max-w-prose text-pretty text-lg">
                {details.description}
              </p>
            )}

            <h2 className="label mt-10 text-sm">Notas na xícara</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {coffee.notes.map((note) => (
                <li key={note} className="border border-ink/30 px-4 py-1.5">
                  {note}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <RoastLevel level={coffee.roast} label={coffee.roastLabel} />
              <span className="text-sm text-muted">
                Embalagem de {coffee.weight}
              </span>
            </div>

            <div className="mt-12 border-t border-line pt-10">
              <div className="flex flex-wrap gap-4">
                <ButtonLink to="/contato" size="lg">
                  Falar com a gente
                </ButtonLink>
                <ButtonLink to="/" size="lg" variant="outline">
                  Conhecer a assinatura
                </ButtonLink>
              </div>
              <p className="mt-5 max-w-[42ch] text-sm text-muted">
                Torramos às terças e quintas. Fale com a gente para saber onde
                encontrar este café.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ficha técnica + perfil sensorial */}
      {details && (
        <section className="mt-24 border-y border-line bg-surface py-16 md:mt-32 md:py-20">
          <div className="wrapper grid gap-16 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <div>
              <h2 className="text-3xl md:text-4xl">Ficha técnica</h2>
              <dl className="mt-8 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
                <Spec label="Fazenda" value={details.farm} />
                <Spec label="Produtor" value={details.producer} />
                <Spec label="Região" value={coffee.origin} />
                <Spec
                  label="Altitude"
                  value={coffee.altitude ?? "Não informada"}
                />
                <Spec label="Variedade" value={details.variety} />
                <Spec label="Processo" value={details.process} />
                <Spec label="Safra" value={details.harvest} />
                <Spec label="Pontuação" value={`${details.score} pontos`} />
              </dl>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl">Perfil sensorial</h2>
              <div className="mt-8">
                <SensoryProfile sensory={details.sensory} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* como preparar */}
      <section className="wrapper px-6 pt-20 md:pt-28">
        <h2 className="text-3xl md:text-5xl">Como preparar</h2>
        <p className="mt-4 max-w-[48ch] text-pretty text-muted">
          Receitas-base para começar. Ajuste a moagem e o tempo até achar o seu
          ponto.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {brewGuide(coffee.roast).map((guide) => (
            <li key={guide.method} className="border border-line p-7">
              <h3 className="text-2xl">{guide.method}</h3>
              <dl className="mt-6 grid gap-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">Proporção</dt>
                  <dd className="font-medium">{guide.ratio}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">Água</dt>
                  <dd className="font-medium">{guide.temp}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">Tempo</dt>
                  <dd className="font-medium">{guide.time}</dd>
                </div>
              </dl>
              <p className="mt-5 text-pretty text-muted">{guide.tip}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* relacionados */}
      <section className="wrapper px-6 pt-24 md:pt-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl md:text-5xl">Você também pode gostar</h2>
          <Link
            to="/cafes"
            className="font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-dark"
          >
            Ver todos os cafés
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((c) => (
            <li key={c.slug}>
              <CoffeeCard coffee={c} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
