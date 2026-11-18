import { CalendarClock, Coffee, SlidersHorizontal } from "lucide-react";
import subscriptionImage from "../../../assets/images/assinatura.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";

const choices = [
  { icon: Coffee, title: "O café", text: "Entre os oito cafés da casa." },
  {
    icon: SlidersHorizontal,
    title: "A moagem",
    text: "Em grão, para coador ou espresso.",
  },
  {
    icon: CalendarClock,
    title: "A frequência",
    text: "A cada 15 dias ou todo mês.",
  },
];

export const Subscription = () => {
  return (
    <section className="pb-24 md:pb-32">
      <div className="wrapper px-6">
        <div className="grid overflow-hidden border border-line bg-surface md:grid-cols-2">
          <div className="relative min-h-72 border-b border-line md:min-h-130 md:border-b-0 md:border-r">
            <img
              src={subscriptionImage}
              alt="Caixa de envio aberta com três embalagens de café Lenta"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-14">
            <p className="label">Assinatura</p>
            <h2 className="mt-3 text-4xl text-balance md:text-5xl">
              Receba café fresco todo mês.
            </h2>

            <ul className="mt-8 grid gap-5">
              {choices.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center border border-line text-accent-dark">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <p>
                    <span className="font-medium">
                      Escolha {title.toLowerCase()}.
                    </span>{" "}
                    <span className="text-muted">{text}</span>
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-line pt-6 text-muted">
              Pause ou cancele quando quiser.
            </p>

            <div className="mt-8">
              <ButtonLink to="/" size="lg">
                Conhecer a assinatura
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
