import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "../ui/Logo";

const shopLinks = [
  { to: "/cafes", label: "Cafés" },
  { to: "/", label: "Assinatura" },
] as const;

const brandLinks = [
  { to: "/origens", label: "Origens" },
  { to: "/historia", label: "Nossa história" },
  { to: "/contato", label: "Contato" },
] as const;

const linkClasses =
  "text-bg/70 transition-colors duration-200 hover:text-accent";
const headingClasses =
  "mb-4 text-xs font-medium uppercase tracking-label text-bg/50";

export const Footer = () => {
  const emailId = useId();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <footer id="contato" className="bg-ink text-bg">
      <div className="wrapper px-6 pb-8 pt-16 md:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr_1.3fr] lg:gap-16">
          <div>
            <Link
              to="/"
              aria-label="Lenta, página inicial"
              className="inline-block"
            >
              <Logo onDark />
            </Link>
            <p className="mt-6 max-w-[28ch] text-pretty text-bg/70">
              Café torrado devagar, em pequenos lotes, em Poços de Caldas, Minas
              Gerais.
            </p>

            <ul className="mt-8 grid gap-2">
              <li>
                <a href="mailto:ola@lentacafes.com.br" className={linkClasses}>
                  ola@lentacafes.com.br
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/lentacafes"
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClasses} inline-flex items-center gap-1`}
                >
                  @lentacafes
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8">
            <div>
              <h3 className={headingClasses}>Loja</h3>
              <ul className="grid gap-3">
                {shopLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className={linkClasses}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={headingClasses}>Lenta</h3>
              <ul className="grid gap-3">
                {brandLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className={linkClasses}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div>
            <h3 className="font-serif text-3xl">Receba as torras novas</h3>
            <p className="mt-3 max-w-[34ch] text-pretty text-bg/70">
              Avisamos quando sai um lote novo e mandamos dicas de preparo.
            </p>

            {sent ? (
              <p
                role="status"
                className="mt-6 border border-accent px-4 py-3 text-bg"
              >
                Obrigado! Você está na lista.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor={emailId} className="sr-only">
                  E-mail
                </label>
                <input
                  id={emailId}
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="min-w-0 flex-1 border-2 border-bg/30 bg-transparent px-4 py-3.5 text-bg placeholder:text-bg/40 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="border-2 border-accent bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-bg hover:bg-bg"
                >
                  Assinar
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-bg/15 pt-6 text-sm text-bg/50 sm:flex-row sm:justify-between">
          <p>© 2026 Lenta Cafés</p>
          <p>Projeto conceitual para portfólio</p>
        </div>
      </div>
    </footer>
  );
};
