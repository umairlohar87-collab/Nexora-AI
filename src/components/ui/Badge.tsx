import type { HTMLAttributes } from "react";

export type BadgeTone = "neutral" | "indigo" | "cyan" | "emerald" | "amber" | "red";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-slate-400/12 text-slate-400 border-slate-400/22",
  indigo: "bg-indigo-500/16 text-indigo-300 border-indigo-500/40",
  cyan: "bg-cyan-500/16 text-cyan-300 border-cyan-500/45",
  emerald: "bg-emerald-500/16 text-emerald-300 border-emerald-500/45",
  amber: "bg-amber-500/16 text-amber-300 border-amber-500/45",
  red: "bg-red-500/16 text-red-300 border-red-500/42",
};

export function Badge({
  tone = "neutral",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${TONE_CLASSES[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
