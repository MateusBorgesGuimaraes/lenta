export const Quote = () => {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 select-none font-serif text-[16rem] leading-none text-accent/25 md:top-0 md:text-[24rem]"
      >
        “
      </span>

      <figure className="wrapper relative px-6 text-center">
        <blockquote className="mx-auto max-w-4xl font-serif text-4xl italic leading-[1.1] tracking-tight text-ink [font-variation-settings:'SOFT'_100,'WONK'_1] md:text-6xl">
          Um bom café não pede pressa, pede{" "}
          <span className="font-semibold not-italic text-accent-dark underline decoration-accent decoration-2 underline-offset-[0.25em]">
            atenção.
          </span>
        </blockquote>

        <figcaption className="mt-12 flex flex-col items-center gap-3">
          <span aria-hidden="true" className="h-px w-12 bg-accent" />
          <cite className="font-medium not-italic">Tiago Resende</cite>
          <span className="text-xs font-medium uppercase tracking-label text-muted">
            Torrador e fundador
          </span>
        </figcaption>
      </figure>
    </section>
  );
};
