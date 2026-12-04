import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function PublicFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#06080F]/85 py-11">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/">
          <BrandLogo />
        </Link>

        <nav
          className="flex flex-wrap items-center gap-6 text-sm text-slate-400"
          aria-label="Footer Navigation"
        >
          <Link href="/" className="hover:text-slate-100 transition-colors">
            Home
          </Link>
          <Link href="/team" className="hover:text-slate-100 transition-colors">
            Team &amp; Architecture
          </Link>
          <Link href="/login" className="hover:text-slate-100 transition-colors">
            Login
          </Link>
          <Link href="/signup" className="hover:text-slate-100 transition-colors">
            Create Workspace
          </Link>
          <Link
            href="/mission-control"
            className="font-semibold text-cyan-400 hover:underline"
          >
            Live Demo
          </Link>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" />
          <span>All 5 Core Agents Operational • 99.98% Uptime</span>
        </div>
      </div>
    </footer>
  );
}
