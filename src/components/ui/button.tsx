import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-brand-blue text-white hover:bg-blue-700 border-brand-blue",
  secondary: "bg-white text-navy hover:bg-slate-50 border-slate-300",
  dark: "bg-navy text-white hover:bg-slate-800 border-navy",
  ghost: "bg-transparent text-navy hover:bg-blue-50 border-transparent",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-bold transition-colors",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof styles;
}) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
