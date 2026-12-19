"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/servizi", label: "Servizi" },
  { href: "/sedi", label: "Sedi e orari" },
  { href: "/news", label: "News" },
  { href: "/trasparenza", label: "Trasparenza" },
  { href: "/contatti", label: "Contatti" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <img src="/logo-monogram.png" alt="" width={42} height={74} />
          <span className="brand-text">
            <strong>Assilaghi</strong>
            <span>di Luca ed Eleonora Torre</span>
          </span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-principale"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav id="menu-principale" className={`nav ${open ? "open" : ""}`} aria-label="Principale">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link className="btn btn-primary" href="/contatti" onClick={() => setOpen(false)}>
            Richiedi consulenza
          </Link>
        </nav>
      </div>
    </header>
  );
}
