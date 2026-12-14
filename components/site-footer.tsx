import { MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { SITE } from "@/lib/site";
import { Logo } from "./logo";
import PlayBadge from "./play-badge";

/* lucide-react tidak lagi menyertakan ikon merek, jadi digambar sendiri. */
const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5 shrink-0",
} as const;

function WhatsAppIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...ICON_PROPS}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M16.5 7.5v.01" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...ICON_PROPS}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

const CONTACTS: { href: string; label: string; aria: string; icon: ReactNode; external: boolean }[] = [
  { href: SITE.whatsapp, label: SITE.phone, aria: `WhatsApp ${SITE.phone}`, icon: <WhatsAppIcon />, external: true },
  { href: SITE.instagram, label: SITE.instagramHandle, aria: `Instagram ${SITE.instagramHandle}`, icon: <InstagramIcon />, external: true },
  { href: `mailto:${SITE.email}`, label: SITE.email, aria: `Email ${SITE.email}`, icon: <MailIcon />, external: false },
];

const COLUMNS = [
  {
    title: "Produk",
    links: [
      { label: "Fitur", href: "#fitur" },
      { label: "Aplikasi", href: "#aplikasi" },
      { label: "Mini Display", href: "#mini-display" },
      { label: "Harga", href: "#harga" },
      { label: "FAQ", href: "#faq" },
      { label: "Masuk ke akun", href: SITE.appUrl },
    ],
  },
  {
    title: "Kemampuan",
    links: [
      { label: "Kasir offline", href: "#offline" },
      { label: "Absensi karyawan", href: "#absensi" },
      { label: "Multi cabang", href: "#cabang" },
      { label: "Panduan absensi", href: `${SITE.docsUrl}/panduan/absensi` },
    ],
  },
  {
    title: "Ketentuan",
    links: [
      { label: "Kebijakan Privasi", href: "/privacy" },
      { label: "Syarat & Ketentuan", href: "/syarat" },
    ],
  },
];

const APPS = [
  { name: "hifloo POS", soon: false },
  { name: "Hifood", soon: true },
  { name: "Hifood Mitra", soon: true },
];

const HEADING = "text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#A39A92]";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-[#CFC8C0]">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <Logo variant="onBrand" className="h-7 w-auto" />
            <p className="mt-4 leading-relaxed">Sistem kasir, stok, dan karyawan untuk usaha kecil dan menengah di Indonesia.</p>

            <h2 className={`mt-8 ${HEADING}`}>Hubungi kami</h2>
            <ul className="mt-4 flex flex-col items-start gap-2.5">
              {CONTACTS.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    aria-label={c.aria}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#2A2521] pl-3 pr-4 text-sm text-white transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-accent"
                  >
                    {c.icon}
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2.5 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#A39A92]" aria-hidden="true" />
              {SITE.address}
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className={HEADING}>{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className={HEADING}>Aplikasi</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {APPS.map((app) => (
                <li key={app.name}>
                  {app.name}
                  {app.soon && <span className="ml-1.5 text-[11px] text-[#F5D9AE]">· segera</span>}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <PlayBadge className="h-[52px] w-auto" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#3A342F] pt-6 text-sm text-[#A39A92] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name} · Dibuat di Kubu Raya, Kalimantan Barat.
          </p>
          <p className="text-xs">Google Play dan logo Google Play adalah merek dagang Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
