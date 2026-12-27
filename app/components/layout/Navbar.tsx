"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, School } from "lucide-react";
import { siteConfig } from "@/app/config/site";
import { ThemeToggle } from "../theme/ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-card">
            <School className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={siteConfig.loginUrl}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            Login
          </a>
          <Link
            href="/request-demo"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Request Demo
          </Link>
        </div>

        {/* Mobile Toggle */}
       <div className="flex items-center gap-2 md:hidden">
  <ThemeToggle />
  <button
    type="button"
    onClick={() => setMobileOpen((prev) => !prev)}
    aria-label="Toggle navigation menu"
    aria-expanded={mobileOpen}
    className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-muted"
  >
    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
  </button>
</div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <a
                href={siteConfig.loginUrl}
                className="rounded-xl border border-border px-4 py-2.5 text-center text-sm font-semibold text-foreground hover:bg-muted"
              >
                Login
              </a>
              <Link
                href="/request-demo"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                Request Demo
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}