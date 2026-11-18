import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const steps = [
  {
    n: "01",
    title: "Colheita",
    text: "Colhida à mão, só no ponto.",
    meta: "Maio a setembro",
    x: 12.5,
    y: 78,
  },
  {
    n: "02",
    title: "Secagem",
    text: "Em terreiro, com revolvimento diário.",
    meta: "10 a 20 dias",
    x: 37.5,
    y: 50,
  },
  {
    n: "03",
    title: "Torra",
    text: "Curva lenta, feita à mão pelo Tiago.",
    meta: "Cerca de 12 minutos",
    x: 62.5,
    y: 28,
  },
  {
    n: "04",
    title: "Xícara",
    text: "Provada e aprovada antes de embalar.",
    meta: "Antes de cada lote",
    x: 87.5,
    y: 16,
  },
] as const;

const CURVE =
  "M0 152 C60 148.5 90 138.6 125 128.7 S300 92.4 375 82.5 S550 52.8 625 46.2 S800 29.7 875 26.4 S970 23.1 1000 23.1";

function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

const metaClasses = "text-xs font-medium uppercase tracking-label text-bg/50";

export const Process = () => {
  const [curveRef, inView] = useInView<HTMLDivElement>();

  return (
    <section className="bg-ink py-16 text-bg md:py-20">
      <div className="wrapper px-6">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 className="text-4xl md:text-5xl">Da fazenda à xícara</h2>
          <p className="max-w-[36ch] text-pretty text-bg/70 md:text-right">
            Cada etapa leva o tempo que precisa. É por isso que o nosso café é
            lento.
          </p>
        </div>

        <div ref={curveRef} className="hidden md:block">
          <div className="relative aspect-1000/165">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 border-b border-bg/15"
            />

            <svg
              viewBox="0 0 1000 165"
              aria-hidden="true"
              className="absolute inset-0 size-full overflow-visible"
            >
              <path
                d={CURVE}
                pathLength={1}
                strokeDasharray="1 2"
                strokeWidth={3}
                strokeLinecap="round"
                className={cn(
                  "fill-none stroke-accent transition-[stroke-dashoffset] duration-2400 ease-out",
                  "motion-reduce:transition-none motion-reduce:[stroke-dashoffset:0]",
                  inView ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]",
                )}
              />
            </svg>

            {steps.map((step, i) => {
              const delay = `${500 + i * 550}ms`;
              const visible = inView
                ? "opacity-100"
                : "opacity-0 motion-reduce:opacity-100";
              const isLast = i === steps.length - 1;

              return (
                <div
                  key={step.n}
                  aria-hidden="true"
                  className="absolute inset-y-0 w-0"
                  style={{ left: `${step.x}%` }}
                >
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 border-l border-dashed border-bg/30 transition-opacity duration-700 motion-reduce:transition-none",
                      visible,
                    )}
                    style={{ top: `${step.y}%`, transitionDelay: delay }}
                  />
                  <span
                    className={cn(
                      "absolute left-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent",
                      "transition-[opacity,scale] duration-500 motion-reduce:transition-none",
                      isLast ? "bg-accent" : "bg-ink",
                      inView
                        ? "scale-100 opacity-100"
                        : "scale-0 opacity-0 motion-reduce:scale-100 motion-reduce:opacity-100",
                    )}
                    style={{ top: `${step.y}%`, transitionDelay: delay }}
                  />
                </div>
              );
            })}
          </div>

          <ol className="grid grid-cols-4 pt-6">
            {steps.map((step) => (
              <li
                key={step.n}
                className="flex flex-col items-center px-4 text-center"
              >
                <span className="font-serif text-5xl italic leading-none text-accent">
                  {step.n}
                </span>
                <h3 className="mt-3 text-2xl text-bg">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[24ch] text-pretty text-bg/70">
                  {step.text}
                </p>
                <p className={cn("mt-auto pt-4", metaClasses)}>{step.meta}</p>
              </li>
            ))}
          </ol>
        </div>

        <ol className="ml-2 border-l border-accent/60 pl-8 md:hidden">
          {steps.map((step, i) => (
            <li key={step.n} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-10 top-2 size-4 rounded-full border-2 border-accent",
                  i === steps.length - 1 ? "bg-accent" : "bg-ink",
                )}
              />
              <span className="font-serif text-5xl italic leading-none text-accent">
                {step.n}
              </span>
              <h3 className="mt-3 text-2xl text-bg">{step.title}</h3>
              <p className="mt-2 max-w-[28ch] text-pretty text-bg/70">
                {step.text}
              </p>
              <p className={cn("mt-3", metaClasses)}>{step.meta}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
