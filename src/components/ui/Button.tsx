import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "emerald" | "danger-outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 shadow-lg shadow-cyan-500/10 disabled:bg-cyan-400/40 disabled:text-slate-900/60",
  secondary:
    "bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 disabled:opacity-50",
  emerald:
    "bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 shadow-lg shadow-emerald-500/10 disabled:opacity-50",
  "danger-outline":
    "bg-transparent text-red-400 border border-red-500/60 hover:bg-red-500/10 hover:border-red-500 disabled:opacity-50",
  ghost:
    "bg-transparent text-slate-300 hover:bg-slate-800 hover:text-slate-100 disabled:opacity-50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-sm",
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
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
