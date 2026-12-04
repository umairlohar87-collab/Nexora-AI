"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./ui/Button";

export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-panel sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="NEXORA AI Home">
          <BrandLogo />
        </Link>

        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
          >
            How It Works
          </Link>
          <Link
            href="/#capabilities"
            className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
          >
            Capabilities
          </Link>
          <Link
            href="/team"
            className={`text-sm font-medium transition-colors hover:text-slate-100 ${
              pathname === "/team" ? "text-slate-100" : "text-slate-400"
            }`}
          >
            Architecture &amp; Team
          </Link>
          <Link
            href="/mission-control"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] animate-pulse" />
            Live Demo
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-white cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-white/[0.08] bg-[#06080F]/95 px-6 py-4 flex flex-col gap-3">
          <Link
            href="/#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 text-sm text-slate-300"
          >
            How It Works
          </Link>
          <Link
            href="/#capabilities"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 text-sm text-slate-300"
          >
            Capabilities
          </Link>
          <Link
            href="/team"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 text-sm text-slate-300"
          >
            Architecture &amp; Team
          </Link>
          <Link
            href="/mission-control"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 text-sm text-cyan-300 font-medium"
          >
            Live Demo Workspace
          </Link>
          <div className="h-px bg-white/[0.08] my-1" />
          <div className="grid grid-cols-2 gap-2.5">
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/signup" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full" size="sm">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
