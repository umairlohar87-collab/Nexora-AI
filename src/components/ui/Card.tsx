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
        elevated ? "hover:-translate-y-1 hover:border-[#6290C8]/65" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
