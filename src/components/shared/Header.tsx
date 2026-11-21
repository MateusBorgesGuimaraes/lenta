import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bean, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "../ui/Logo";

type NavLink = {
  to: "/" | "/cafes" | "/origens" | "/historia";
  hash?: string;
  label: string;
};

const links: NavLink[] = [
  { to: "/cafes", label: "Cafés" },
  { to: "/origens", label: "Origens" },
  { to: "/historia", label: "Nossa história" },
  { to: "/", hash: "contato", label: "Contato" },
];

const leftLinks = links.slice(0, 2);
const rightLinks = links.slice(2);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const beanClasses =
  "pointer-events-none absolute -left-5 top-1/2 size-3.5 -translate-y-1/2 scale-50 -rotate-45 opacity-0 " +
  "transition-[opacity,transform] duration-300 ease-out " +
  "group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-50 " +
  "group-focus-visible:scale-100 group-focus-visible:rotate-0 group-focus-visible:opacity-50 " +
  "group-data-[status=active]:scale-100 group-data-[status=active]:rotate-0 group-data-[status=active]:opacity-100 " +
  "motion-reduce:transition-none";

const activeOptionsFor = (hash?: string) =>
  hash ? { includeHash: true } : undefined;

function NavItem({ to, hash, label, solid }: NavLink & { solid: boolean }) {
  const className = cn(
    "group relative flex items-center py-2 text-base font-medium transition-colors duration-200",
    focusRing,
    solid
      ? "text-ink/70 hover:text-ink data-[status=active]:text-ink"
      : "text-bg/80 hover:text-bg data-[status=active]:text-bg",
  );

  return (
    <li>
      <Link
        to={to}
        hash={hash}
        activeOptions={activeOptionsFor(hash)}
        className={className}
      >
        <Bean
          aria-hidden="true"
          className={cn(
            beanClasses,
            solid ? "text-accent-dark" : "text-accent",
          )}
        />
        {label}
      </Link>
    </li>
  );
}

export const Header = () => {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 24,
  );
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = !isHome || scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 transition-colors duration-300 motion-reduce:transition-none",
        solid ? "text-ink" : "text-bg",
      )}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-4 focus:py-2 focus:text-ink focus:outline-2 focus:outline-ink"
      >
        Pular para o conteúdo
      </a>

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 border-b border-line bg-bg/95 backdrop-blur transition-opacity duration-300 motion-reduce:transition-none",
          solid ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 bg-linear-to-b from-ink/70 to-transparent transition-opacity duration-300 motion-reduce:transition-none",
          solid ? "opacity-0" : "opacity-100",
        )}
      />

      <nav
        aria-label="Principal"
        className={cn(
          "wrapper grid grid-cols-[1fr_auto_1fr] items-center px-6 transition-[height] duration-300 motion-reduce:transition-none",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <div className="flex items-center justify-self-start">
          <ul className="hidden items-center gap-10 md:flex">
            {leftLinks.map((link) => (
              <NavItem key={link.label} {...link} solid={solid} />
            ))}
          </ul>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Menu"
            className={cn(
              "-ml-2 grid size-11 place-items-center md:hidden",
              focusRing,
            )}
          >
            {open ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
          </button>
        </div>

        <Link
          to="/"
          aria-label="Lenta, página inicial"
          onClick={() => setOpen(false)}
          className={focusRing}
        >
          <Logo onDark={!solid} />
        </Link>

        <ul className="hidden items-center gap-10 justify-self-end md:flex">
          {rightLinks.map((link) => (
            <NavItem key={link.label} {...link} solid={solid} />
          ))}
        </ul>
      </nav>

      <nav
        id="menu-mobile"
        aria-label="Menu móvel"
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <ul className="wrapper max-h-[calc(100dvh-5rem)] overflow-y-auto px-6 pb-4">
            {links.map(({ to, hash, label }) => (
              <li key={label} className="border-t border-line">
                <Link
                  to={to}
                  hash={hash}
                  activeOptions={activeOptionsFor(hash)}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between py-4 font-serif text-2xl font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current data-[status=active]:text-accent-dark"
                >
                  {label}

                  <Bean
                    aria-hidden="true"
                    className="size-5 text-accent-dark opacity-0 group-data-[status=active]:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};
