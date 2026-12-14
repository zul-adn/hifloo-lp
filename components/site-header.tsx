"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";
import DaftarButton from "./daftar-button";
import { Logo } from "./logo";

const LINKS = [
  { href: "#fitur", label: "Fitur" },
  { href: "#aplikasi", label: "Aplikasi" },
  { href: "#mini-display", label: "Mini Display" },
  { href: "#harga", label: "Harga" },
  { href: "#faq", label: "FAQ" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Kunci scroll halaman selama menu mobile terbuka.
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onEsc);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-16 items-center justify-between gap-10 md:h-[72px] md:justify-start">
        <a href="#atas" aria-label="hifloo — beranda" className="flex">
          <Logo className="h-[26px] w-auto md:h-[30px]" title="" />
        </a>

        <nav aria-label="Navigasi utama" className="hidden flex-1 items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-ink-3 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <a href={SITE.appUrl} className="hidden text-sm font-medium text-ink hover:text-accent-2 md:inline">
          Masuk
        </a>
        <DaftarButton
          source="header"
          className="hidden h-11 items-center rounded-xl bg-accent px-[18px] text-sm font-semibold text-white transition-colors hover:bg-accent-2 md:inline-flex"
        >
          Mulai gratis
        </DaftarButton>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="menu-mobile" className="border-t border-line bg-white md:hidden">
          <nav aria-label="Navigasi utama" className="shell flex flex-col py-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3.5 text-[0.9375rem] text-ink-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE.appUrl}
              onClick={() => setMenuOpen(false)}
              className="border-b border-line py-3.5 text-[0.9375rem] text-ink-2"
            >
              Masuk
            </a>
            <DaftarButton
              source="mobile-menu"
              onClick={() => setMenuOpen(false)}
              className="my-4 w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white"
            >
              Mulai gratis
            </DaftarButton>
          </nav>
        </div>
      )}
    </header>
  );
}
