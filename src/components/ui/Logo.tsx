import { useId } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  onDark?: boolean;
  className?: string;
}

export function Logo({ onDark = false, className }: LogoProps) {
  const maskId = `lenta-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <span
      className={cn(
        "group inline-flex items-center gap-2 sm:gap-2.5",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={cn(
          "size-7 shrink-0 transition-[transform,color] duration-500 ease-out group-hover:rotate-20 motion-reduce:transition-none sm:size-8",
          onDark ? "text-accent" : "text-accent-dark",
        )}
      >
        <defs>
          <mask id={maskId}>
            <rect width="32" height="32" fill="white" />
            <path
              d="M21 5C12 11 20 21 11 27"
              fill="none"
              stroke="black"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <ellipse
            cx="16"
            cy="16"
            rx="9.5"
            ry="13"
            transform="rotate(25 16 16)"
            fill="currentColor"
          />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.65rem] font-semibold tracking-tight">
          Lenta
        </span>
        <span className="mt-1 text-[0.6875rem] font-medium uppercase tracking-label opacity-80">
          Torrefação
        </span>
      </span>
    </span>
  );
}
