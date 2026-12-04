import type { ButtonHTMLAttributes } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "emerald"
  | "danger-outline"
  | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white font-semibold border border-white/15 shadow-[0_8px_24px_-6px_rgba(99,102,241,0.45)] hover:-translate-y-px hover:brightness-110 hover:shadow-[0_12px_28px_-4px_rgba(99,102,241,0.55)] disabled:opacity-50 disabled:translate-y-0",
  secondary:
    "bg-cyan-500/12 text-cyan-300 font-semibold border border-cyan-500/35 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_-4px_rgba(6,182,212,0.35)] disabled:opacity-50",
  emerald:
    "bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/40 hover:bg-emerald-500/25 disabled:opacity-50",
  "danger-outline":
    "bg-red-500/12 text-red-300 font-semibold border border-red-500/40 hover:bg-red-500/22 disabled:opacity-50",
  ghost:
    "bg-white/[0.04] text-slate-100 font-medium border border-white/[0.08] hover:bg-white/[0.09] hover:border-white/[0.16] disabled:opacity-50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-[0.95rem] rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
