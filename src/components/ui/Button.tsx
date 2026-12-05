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
    "bg-gradient-to-br from-[#6290C8] to-[#376996] text-white font-semibold border border-[#829CBC]/40 shadow-[0_8px_24px_-6px_rgba(98,144,200,0.45)] hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_14px_34px_-4px_rgba(98,144,200,0.7)] disabled:opacity-50 disabled:translate-y-0",
  secondary:
    "bg-[#376996]/35 text-[#DCE9F7] font-semibold border border-[#6290C8]/45 hover:bg-[#376996]/55 hover:shadow-[0_0_20px_-4px_rgba(98,144,200,0.4)] disabled:opacity-50",
  emerald:
    "bg-emerald-500/18 text-emerald-300 font-semibold border border-emerald-400/45 hover:bg-emerald-500/28 disabled:opacity-50",
  "danger-outline":
    "bg-red-500/14 text-red-300 font-semibold border border-red-400/45 hover:bg-red-500/24 disabled:opacity-50",
  ghost:
    "bg-[#1F487E]/35 text-slate-100 font-medium border border-[#829CBC]/25 hover:bg-[#376996]/45 hover:border-[#6290C8]/55 disabled:opacity-50",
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
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6290C8] disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
