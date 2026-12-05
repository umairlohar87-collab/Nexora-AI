import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#829CBC]/20 bg-[#15274A]/90 py-11">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/">
          <BrandLogo />
        </Link>

        <nav
          className="flex flex-wrap items-center gap-6 text-sm text-[#B6CBE0]"
          aria-label="Footer Navigation"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/team" className="hover:text-white transition-colors">
            Team &amp; Architecture
          </Link>
          <Link href="/login" className="hover:text-white transition-colors">
            Login
          </Link>
          <Link href="/signup" className="hover:text-white transition-colors">
            Create Workspace
          </Link>
          <Link
            href="/mission-control"
            className="font-semibold text-[#6290C8] hover:underline"
          >
            Live Demo
          </Link>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" />
          <span>All 5 Core Agents Operational • 99.98% Uptime</span>
        </div>
      </div>
    </footer>
  );
}
