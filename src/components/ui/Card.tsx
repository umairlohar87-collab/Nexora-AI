import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  glass?: boolean;
}

export function Card({
  className = "",
  elevated = false,
  glass = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`${glass ? "glass-panel rounded-[18px]" : "surface-card"} ${
        elevated ? "hover:-translate-y-0.5 hover:border-cyan-400/40" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
