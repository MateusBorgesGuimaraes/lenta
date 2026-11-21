import { cn } from "@/lib/utils";
import garagemPhoto from "@/assets/images/garagem.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { milestones, team, values } from "@/data/history";

export default function HistoriaPage() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="pb-0 pt-28 outline-none md:pt-40"
    >
      <header className="wrapper px-6">
        <h1 className="text-balance text-4xl sm:text-5xl md:text-7xl">
          Uma torra de cada vez
        </h1>

        <p className="mt-8 max-w-4xl text-pretty font-serif text-2xl leading-[1.2] sm:text-3xl md:mt-14 md:text-5xl">
          A Lenta começou em <em className="italic text-accent-dark">2018</em>,
          num torrador de 5 kg na garagem do Tiago, em Poços de Caldas. A ideia
          era simples: torrar um café que ele mesmo quisesse tomar.
        </p>
      </header>

      <div className="wrapper mt-10 px-6 md:mt-20">
        <div className="aspect-4/3 overflow-hidden border border-line bg-surface md:aspect-21/9">
          <img
            src={garagemPhoto}
            alt="Garagem onde a Lenta começou, com um torrador de 5 kg e sacas de café verde"
            width={1600}
            height={900}
            decoding="async"
            className="size-full object-cover"
          />
        </div>
      </div>

      <section className="wrapper px-6 pt-10 md:pt-20">
        <div className="grid gap-6 text-pretty text-base sm:text-lg md:grid-cols-2 md:gap-16">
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

      <section
        aria-labelledby="linha-do-tempo-titulo"
        className="mt-16 bg-ink py-14 text-bg md:mt-32 md:py-20"
      >
        <div className="wrapper px-6">
          <h2
            id="linha-do-tempo-titulo"
            className="text-balance text-3xl sm:text-4xl md:text-5xl"
          >
            De 2018 até hoje
          </h2>

          <ol
            role="list"
            className="mt-12 grid gap-10 md:mt-14 lg:grid-cols-5 lg:gap-8"
          >
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="relative border-l border-bg/25 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[-6.5px] top-1.5 size-3 border-2 border-accent lg:left-0 lg:top-[-6.5px]",
                    i === milestones.length - 1 ? "bg-accent" : "bg-ink",
                  )}
                />
                <p className="font-serif text-4xl italic leading-none text-accent sm:text-5xl">
                  {m.year}
                </p>
                <h3 className="mt-4 text-balance text-xl text-bg">{m.title}</h3>
                <p className="mt-2 text-pretty text-bg/70">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="equipe-titulo"
        className="wrapper px-6 py-16 md:py-32"
      >
        <div className="mb-10 max-w-xl md:mb-14">
          <h2
            id="equipe-titulo"
            className="text-balance text-3xl sm:text-4xl md:text-5xl"
          >
            Quem torra, prova e envia
          </h2>
          <p className="mt-4 text-pretty text-muted">
            Três das seis pessoas que fazem a Lenta.
          </p>
        </div>

        <ul
          role="list"
          className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-y-14 lg:grid-cols-3"
        >
          {team.map((person) => (
            <li key={person.name}>
              <div className="aspect-4/5 overflow-hidden border border-line bg-surface">
                <img
                  src={person.photo}
                  alt={person.alt}
                  width={928}
                  height={1152}
                  loading="lazy"
                  decoding="async"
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

      <section
        aria-labelledby="valores-titulo"
        className="border-y border-line bg-surface py-14 md:py-28"
      >
        <div className="wrapper px-6">
          <h2
            id="valores-titulo"
            className="text-balance text-3xl sm:text-4xl md:text-5xl"
          >
            No que acreditamos
          </h2>

          <ul role="list" className="mt-10 border-b border-line md:mt-12">
            {values.map((value) => (
              <li
                key={value.title}
                className="group grid gap-3 border-t border-line py-7 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-12 md:py-10"
              >
                <h3 className="font-serif text-4xl italic transition-colors duration-300 group-hover:text-accent-dark motion-reduce:transition-none sm:text-5xl md:text-6xl lg:text-7xl">
                  {value.title}
                </h3>
                <p className="max-w-[44ch] text-pretty text-base text-muted sm:text-lg">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="visita-titulo"
        className="wrapper px-6 py-16 md:py-32"
      >
        <div className="grid gap-8 border border-line p-6 sm:p-8 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-10 md:p-14">
          <div>
            <h2
              id="visita-titulo"
              className="text-balance text-3xl sm:text-4xl md:text-5xl"
            >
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
