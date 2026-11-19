import { BrazilMap } from "@/components/pages/Origens/BrazilMap";
import { FarmPanel } from "@/components/pages/Origens/FarmPanel";
import { farms } from "@/data/farms";
import { Leaf, MapPin, Scale, Users, RouteIcon } from "lucide-react";
import { useState } from "react";

const seals = [
  { icon: Users, label: "Fazenda familiar" },
  { icon: RouteIcon, label: "Rastreável" },
  { icon: Scale, label: "Preço justo" },
  { icon: Leaf, label: "Sem agrotóxico" },
];

export default function OrigensPage() {
  const [selectedId, setSelectedId] = useState(farms[0].id);
  const selected = farms.find((f) => f.id === selectedId) ?? farms[0];

  const showOnMap = (id: string) => {
    setSelectedId(id);
    document.getElementById("mapa")?.scrollIntoView({ block: "start" });
  };

  return (
    <main className="pb-24 pt-32 md:pt-40">
      <header className="wrapper px-6">
        <h1 className="text-5xl md:text-7xl">De onde vem o café</h1>
        <p className="mt-6 max-w-[46ch] text-pretty text-lg text-muted">
          Cada pacote carrega o endereço de quem plantou. Conheça as fazendas
          parceiras e o que cada terra entrega.
        </p>
      </header>

      <section id="mapa" className="wrapper scroll-mt-24 px-6 pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <figure className="self-start border border-line bg-surface p-4 md:p-6">
            <BrazilMap
              farms={farms}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <figcaption className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs text-muted">
              <span>Selecione um ponto para conhecer a fazenda.</span>
              <span>Mapa: MapSVG, CC BY 4.0</span>
            </figcaption>
          </figure>

          <FarmPanel farm={selected} />
        </div>
      </section>

      <section className="mt-24 border-y border-line bg-surface py-20 md:mt-32 md:py-24">
        <div className="wrapper px-6">
          <h2 className="text-4xl md:text-5xl">Quem planta</h2>

          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {farms.map((farm) => (
              <li
                key={farm.id}
                className="flex flex-col border border-line bg-bg p-8 transition-colors duration-300 hover:border-accent"
              >
                <p className="label">
                  {farm.city}, {farm.uf}
                </p>
                <h3 className="mt-3 text-3xl">{farm.name}</h3>
                <p className="mt-2 font-medium">{farm.producer}</p>

                <blockquote className="mt-6 border-l-2 border-accent pl-5 text-pretty text-muted">
                  {farm.quote}
                </blockquote>

                <button
                  type="button"
                  onClick={() => showOnMap(farm.id)}
                  className="mt-8 inline-flex items-center gap-2 self-start text-sm font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-dark"
                >
                  <MapPin aria-hidden="true" className="size-4" />
                  Ver no mapa
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrapper px-6 pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl">Como compramos</h2>
            <p className="mt-8 flex items-baseline gap-4">
              <span className="font-serif text-7xl italic leading-none text-accent-dark">
                5+
              </span>
              <span className="max-w-[16ch] text-muted">
                safras de parceria, no mínimo
              </span>
            </p>
          </div>

          <div className="grid gap-6 text-pretty text-lg md:text-xl">
            <p>Visitamos cada fazenda antes de comprar.</p>
            <p className="text-muted">
              Provamos o lote, negociamos um preço justo e pagamos adiantado.
              Nosso compromisso é manter a parceria por, no mínimo, cinco
              safras.
            </p>
          </div>
        </div>

        <ul className="mt-16 flex flex-wrap gap-4 border-t border-line pt-10">
          {seals.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 border border-leaf px-5 py-3.5 font-medium text-leaf ring-1 ring-leaf/30 ring-offset-4 ring-offset-bg"
            >
              <Icon aria-hidden="true" className="size-5" />
              {label}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
