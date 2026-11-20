import { cn } from "@/lib/utils";
import garagemPhoto from "@/assets/images/garagem.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { milestones, team, values } from "@/data/history";

export default function HistoriaPage() {
  return (
    <main className="pt-32 md:pt-40">
      {/* abertura */}
      <header className="wrapper px-6">
        <h1 className="text-5xl md:text-7xl">Uma torra de cada vez</h1>

        <p className="mt-10 max-w-4xl text-pretty font-serif text-3xl leading-[1.2] md:mt-14 md:text-5xl">
          A Lenta começou em <em className="italic text-accent-dark">2018</em>,
          num torrador de 5 kg na garagem do Tiago, em Poços de Caldas. A ideia
          era simples: torrar um café que ele mesmo quisesse tomar.
        </p>
      </header>

      {/* foto larga */}
      <div className="wrapper mt-14 px-6 md:mt-20">
        <div className="aspect-4/3 overflow-hidden border border-line bg-surface md:aspect-21/9">
          <img
            src={garagemPhoto}
            alt="Garagem onde a Lenta começou, com um torrador de 5 kg e sacas de café verde"
            width={1600}
            height={900}
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* texto em duas colunas */}
      <section className="wrapper px-6 pt-14 md:pt-20">
        <div className="grid gap-8 text-pretty text-lg md:grid-cols-2 md:gap-16">
          <p>
            Tiago cresceu entre cafezais, filho e neto de produtores. Depois de
            anos fora, voltou para entender por que o café da roça era tão
            melhor do que o do mercado. A resposta estava no cuidado, e o
            cuidado leva tempo.
          </p>
          <p>
            Hoje somos seis pessoas, dois torradores e um laboratório de
            degustação. Continuamos torrando em pequenos lotes, às terças e
            quintas, e despachando em até 3 dias. Não temos estoque parado,
            porque café parado perde a graça.
          </p>
        </div>
      </section>

      {/* linha do tempo */}
      <section className="mt-24 bg-ink py-16 text-bg md:mt-32 md:py-20">
        <div className="wrapper px-6">
          <h2 className="text-4xl md:text-5xl">De 2018 até hoje</h2>

          <ol className="mt-14 grid gap-12 md:grid-cols-5 md:gap-8">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="relative border-l border-bg/25 pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-8"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[-6.5px] top-1.5 size-3 border-2 border-accent md:top-[-6.5px] md:left-0",
                    i === milestones.length - 1 ? "bg-accent" : "bg-ink",
                  )}
                />
                <p className="font-serif text-5xl italic leading-none text-accent">
                  {m.year}
                </p>
                <h3 className="mt-4 text-xl text-bg">{m.title}</h3>
                <p className="mt-2 text-pretty text-bg/70">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* equipe */}
      <section className="wrapper px-6 py-24 md:py-32">
        <div className="mb-14 max-w-xl">
          <h2 className="text-4xl md:text-5xl">Quem torra, prova e envia</h2>
          <p className="mt-4 text-pretty text-muted">
            Três das seis pessoas que fazem a Lenta.
          </p>
        </div>

        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <li key={person.name}>
              <div className="aspect-4/5 overflow-hidden border border-line bg-surface">
                <img
                  src={person.photo}
                  alt={person.alt}
                  width={928}
                  height={1152}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-2xl">{person.name}</h3>
              <p className="label mt-1">{person.role}</p>
              <p className="mt-3 max-w-[34ch] text-pretty text-muted">
                {person.bio}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* valores */}
      <section className="border-y border-line bg-surface py-20 md:py-28">
        <div className="wrapper px-6">
          <h2 className="text-4xl md:text-5xl">No que acreditamos</h2>

          <ul className="mt-12 border-b border-line">
            {values.map((value) => (
              <li
                key={value.title}
                className="group grid gap-4 border-t border-line py-8 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-12 md:py-10"
              >
                <h3 className="font-serif text-5xl italic transition-colors duration-300 group-hover:text-accent-dark md:text-7xl">
                  {value.title}
                </h3>
                <p className="max-w-[44ch] text-pretty text-lg text-muted">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* convite */}
      <section className="wrapper px-6 py-24 md:py-32">
        <div className="grid gap-10 border border-line p-8 md:grid-cols-[1.3fr_1fr] md:items-center md:p-14">
          <div>
            <h2 className="text-3xl text-balance md:text-5xl">
              Venha tomar um café com a gente
            </h2>
            <p className="mt-5 max-w-[46ch] text-pretty text-muted">
              O espaço de degustação abre de quarta a sábado, das 10h às 17h, em
              Poços de Caldas. Dá para provar os lotes da semana e conhecer o
              torrador de perto.
            </p>
          </div>
          <div className="md:justify-self-end">
            <ButtonLink to="/contato" size="lg">
              Como chegar
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
