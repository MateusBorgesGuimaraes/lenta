import { useEffect, useId, useRef, useState, type FormEvent } from "react";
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
  "inline-block py-1 text-bg/70 transition-colors duration-200 hover:text-accent " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bg motion-reduce:transition-none";
const headingClasses =
  "mb-4 text-xs font-medium uppercase tracking-label text-bg/60";

export const Footer = () => {
  const emailId = useId();
  const hintId = useId();
  const newsletterTitleId = useId();
  const [sent, setSent] = useState(false);
  const messageRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (sent) messageRef.current?.focus();
  }, [sent]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <footer id="contato" className="bg-ink text-bg">
      <div className="wrapper px-6 pb-8 pt-16 md:pt-20">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.3fr] lg:gap-16">
          <div>
            <Link
              to="/"
              aria-label="Lenta, página inicial"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bg"
            >
              <Logo onDark />
            </Link>
            <p className="mt-6 max-w-[28ch] text-pretty text-bg/70">
              Café torrado devagar, em pequenos lotes, em Poços de Caldas, Minas
              Gerais.
            </p>

            <ul className="mt-8 grid gap-1">
              <li>
                <a
                  href="mailto:ola@lentacafes.com.br"
                  className={`${linkClasses} wrap-anywhere`}
                >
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
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8">
            <div>
              <h2 className={headingClasses}>Loja</h2>
              <ul className="grid gap-1">
                {shopLinks.map(({ to, label }) => (
                  <li key={label}>
                    <Link to={to} className={linkClasses}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={headingClasses}>Lenta</h2>
              <ul className="grid gap-1">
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

          <div className="md:col-span-2 lg:col-span-1">
            <h2 id={newsletterTitleId} className="font-serif text-3xl">
              Receba as torras novas
            </h2>
            <p id={hintId} className="mt-3 max-w-[34ch] text-pretty text-bg/70">
              Avisamos quando sai um lote novo e mandamos dicas de preparo.
            </p>

            {sent ? (
              <p
                ref={messageRef}
                tabIndex={-1}
                className="mt-6 border border-accent px-4 py-3 text-bg focus:outline-none"
              >
                Obrigado! Você está na lista.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-labelledby={newsletterTitleId}
                className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <label htmlFor={emailId} className="sr-only">
                  E-mail
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-describedby={hintId}
                  placeholder="seu@email.com"
                  className="min-w-0 flex-1 border-2 border-bg/30 bg-transparent px-4 py-3.5 text-bg placeholder:text-bg/60 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                />
                <button
                  type="submit"
                  className="border-2 border-accent bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-bg hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg motion-reduce:transition-none"
                >
                  Assinar
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-bg/15 pt-6 text-sm text-bg/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Lenta Cafés</p>
          <p>Projeto conceitual para portfólio</p>
        </div>
      </div>
    </footer>
  );
};
