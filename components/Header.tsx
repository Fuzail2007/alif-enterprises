
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsapp =
    `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX"}?text=${encodeURIComponent(
      "Hello ALIF ENTERPRISES, please share your latest wholesale price list."
    )}`;

  const links = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/#products" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "Catalogue", href: "/catalogue" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#173d2e]/95 text-white backdrop-blur">
      <div className="container flex min-h-[76px] items-center justify-between gap-3">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="leading-tight"
        >
          <span className="serif block text-xl tracking-[.08em] text-[#d6b875] sm:text-[23px]">
            ALIF ENTERPRISES
          </span>
          <span className="text-[8px] tracking-[.18em] text-white/65 sm:text-[9px]">
            PREMIUM DRY FRUITS WHOLESALE
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-5 text-[11px] uppercase tracking-wider lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[#d6b875]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold !px-3 !py-3 text-xs sm:!px-4"
          >
            Get Rates
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-2xl text-[#d6b875] lg:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#173d2e] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm uppercase tracking-wider text-white/90 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-2 border-t border-white/15" />

            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-widest text-[#d6b875] hover:bg-white/10"
            >
              Admin Login →
            </Link>
          </div>
        </nav>
      )}

      {/* Desktop admin access */}
      <div className="hidden border-t border-white/10 px-6 py-1 text-right lg:block">
        <Link
          href="/admin"
          className="text-[9px] uppercase tracking-widest text-white/50 hover:text-[#d6b875]"
        >
          Admin Login
        </Link>
      </div>
    </header>
  );
}
