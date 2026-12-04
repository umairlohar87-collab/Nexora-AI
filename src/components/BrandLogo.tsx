interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 font-extrabold tracking-tight text-slate-50">
      <span className="shrink-0" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect
            x="2"
            y="2"
            width="28"
            height="28"
            rx="8"
            fill="url(#nexoraLogoGrad)"
            fillOpacity="0.18"
            stroke="url(#nexoraLogoGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M10 21V11L16 17L22 11V21"
            stroke="#F8FAFC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="9" r="2" fill="#06B6D4" />
          <defs>
            <linearGradient
              id="nexoraLogoGrad"
              x1="2"
              y1="2"
              x2="30"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#6366F1" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact ? (
        <span className="text-[1.06rem] leading-none">
          NEXORA{" "}
          <span className="ml-0.5 rounded-md border border-indigo-400/40 bg-gradient-to-br from-indigo-500/30 to-cyan-500/25 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-200 align-middle">
            AI
          </span>
        </span>
      ) : null}
    </span>
  );
}
