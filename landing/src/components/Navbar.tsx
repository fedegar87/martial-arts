"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "#funzionalita", label: "L'app" },
  { href: "#pilota", label: "Pilota 30 giorni" },
  { href: "#domande", label: "Domande" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 material-bar">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 focus-visible:rounded-sm"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/50 bg-[#0a0908] font-display text-xl font-semibold text-primary shadow-[0_0_18px_var(--tint-glow)] transition-colors group-hover:border-primary"
          >
            S
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contatti"
            className="btn-primary !min-h-10 !px-4 !py-2 !text-sm"
          >
            Richiedi una prova
          </a>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border/80 text-foreground transition-colors hover:border-primary/40 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="material-sheet border-t border-border/80 px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contatti"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Richiedi una prova
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
