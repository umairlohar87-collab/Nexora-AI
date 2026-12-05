import type { HTMLAttributes } from "react";

export type BadgeTone = "neutral" | "indigo" | "cyan" | "emerald" | "amber" | "red";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-[#829CBC]/15 text-[#B6CBE0] border-[#829CBC]/30",
  indigo: "bg-[#376996]/35 text-[#D2E2F4] border-[#6290C8]/45",
  cyan: "bg-[#6290C8]/22 text-[#E2EDF8] border-[#6290C8]/50",
  emerald: "bg-emerald-500/18 text-emerald-300 border-emerald-400/45",
  amber: "bg-amber-500/18 text-amber-300 border-amber-400/45",
  red: "bg-red-500/18 text-red-300 border-red-400/45",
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
