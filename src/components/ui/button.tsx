import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-tight transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-[0.98]";
const variants: Record<Variant, string> = {
  primary: "bg-navy text-white shadow-[0_1px_2px_rgb(23_32_64/0.2)] hover:bg-navy-deep",
  secondary: "bg-white text-navy ring-1 ring-inset ring-line hover:ring-navy/30 hover:bg-ice",
  ghost: "text-navy hover:bg-mist",
  light: "bg-white text-navy hover:bg-ice",
  "outline-light": "text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 hover:ring-white/60",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(base, variants[variant], sizes[size], className);

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  external,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className">) {
  const cls = buttonClasses(variant, size, className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, children, ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
