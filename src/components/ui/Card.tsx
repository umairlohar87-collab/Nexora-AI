import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export function Card({
  className = "",
  elevated = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-800 bg-slate-900/90 ${
        elevated
          ? "shadow-lg shadow-slate-950/60 transition-all duration-150 hover:border-slate-700 hover:-translate-y-0.5"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
