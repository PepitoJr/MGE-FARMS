"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  const [open, setOpen] = useState(false);

  // Échap ferme le menu sur téléphone.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#accueil"
          className="flex items-center gap-3 font-display text-2xl font-semibold text-brand-deep no-underline"
        >
          <Image src={site.logo} width={52} height={52} alt="" priority className="size-13 shrink-0" />
          {site.name}
        </a>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton />
        </div>

        <button
          type="button"
          className="menu-toggle xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation principale"
        hidden={!open}
        className="border-t border-line bg-paper xl:hidden"
      >
        <ul className="wrap flex flex-col py-4">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex min-h-12 items-center border-b border-line font-display text-2xl text-ink no-underline"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
