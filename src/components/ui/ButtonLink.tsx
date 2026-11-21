/* eslint-disable react-refresh/only-export-components */
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { createLink } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export type ButtonLinkVariant = "primary" | "outline";
export type ButtonLinkSize = "sm" | "md" | "lg";

const outer =
  "group/btn relative inline-block no-underline " +
  "focus-visible:outline-2 focus-visible:outline-offset-4";

const focusOutline = {
  light: "focus-visible:outline-ink",
  dark: "focus-visible:outline-bg",
} as const;

const inner =
  "flex w-full items-center justify-center gap-2 rounded-none border-2 tracking-wide " +
  "transition-[translate,box-shadow,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "group-hover/btn:translate-x-[calc(var(--lift)*-1)] group-hover/btn:translate-y-[calc(var(--lift)*-1)] " +
  "group-hover/btn:shadow-[var(--lift)_var(--lift)_0_0_var(--shadow)] " +
  "group-focus-visible/btn:translate-x-[calc(var(--lift)*-1)] group-focus-visible/btn:translate-y-[calc(var(--lift)*-1)] " +
  "group-focus-visible/btn:shadow-[var(--lift)_var(--lift)_0_0_var(--shadow)] " +
  "group-active/btn:translate-x-0 group-active/btn:translate-y-0 group-active/btn:shadow-none " +
  "motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0 motion-reduce:group-hover/btn:translate-y-0";

const sizes: Record<ButtonLinkSize, string> = {
  sm: "px-5 py-2.5 text-sm font-medium [--lift:2px]",
  md: "px-6 py-3.5 text-sm font-medium [--lift:3px]",
  lg: "px-6 py-3.5 text-sm font-semibold [--lift:3px] sm:px-9 sm:py-[1.125rem] sm:text-base sm:[--lift:4px]",
};

const variants: Record<ButtonLinkVariant, { light: string; dark: string }> = {
  primary: {
    light: "border-ink bg-accent text-ink [--shadow:var(--color-ink)]",
    dark: "border-bg bg-bg text-ink [--shadow:var(--color-accent)]",
  },
  outline: {
    light:
      "border-ink bg-transparent text-ink [--shadow:var(--color-ink)] group-hover/btn:bg-surface group-focus-visible/btn:bg-surface",
    dark: "border-bg bg-ink/40 text-bg backdrop-blur-sm [--shadow:var(--color-bg)] group-hover/btn:bg-ink/60 group-focus-visible/btn:bg-ink/60",
  },
};

interface ButtonAnchorProps extends ComponentPropsWithoutRef<"a"> {
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
  onDark?: boolean;
}

export const ExternalButtonLink = forwardRef<
  HTMLAnchorElement,
  ButtonAnchorProps
>(function ExternalButtonLink(
  {
    variant = "primary",
    size = "md",
    onDark = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cn(outer, focusOutline[onDark ? "dark" : "light"], className)}
      {...props}
    >
      <span
        className={cn(
          inner,
          sizes[size],
          variants[variant][onDark ? "dark" : "light"],
        )}
      >
        {children}
      </span>
    </a>
  );
});

export const ButtonLink = createLink(ExternalButtonLink);

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
  onDark?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      onDark = false,
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          outer,
          focusOutline[onDark ? "dark" : "light"],
          "cursor-pointer disabled:pointer-events-none disabled:opacity-60",
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            inner,
            sizes[size],
            variants[variant][onDark ? "dark" : "light"],
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);
