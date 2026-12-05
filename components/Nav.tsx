"use client";

import { useState } from "react";
import { nav, profile } from "@/lib/data";
import { CloseIcon, MenuIcon } from "@/components/icons";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fade-in relative z-20 mx-auto max-w-[1240px] px-6 py-6 sm:px-10 sm:py-7" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center justify-between gap-5">
        <a href="#top" className="text-lg font-semibold tracking-tight text-ink">
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden gap-8 text-base md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-muted transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-canvas transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Email me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-xl border border-line text-ink md:hidden"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="mt-4 flex flex-col rounded-2xl border border-line bg-surface p-2 md:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base text-ink hover:bg-hover"
            >
              {item.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="rounded-xl px-4 py-3 text-base text-ink hover:bg-hover">
            Email me
          </a>
        </nav>
      )}
    </header>
  );
}
