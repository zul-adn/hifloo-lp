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

const APPS = [
  { name: "hifloo POS", soon: false },
  { name: "Hifood", soon: true },
  { name: "Hifood Mitra", soon: true },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-[#CFC8C0]">
      <div className="shell flex flex-wrap justify-between gap-10 pb-10 pt-14">
        <div className="max-w-[360px]">
          <Logo variant="onBrand" className="h-7 w-auto" />
          <p className="mt-3.5 text-sm leading-relaxed">Atur bisnismu, terintegrasi dalam satu platform.</p>
          <PlayBadge small className="mt-5" />
        </div>

        <div className="flex flex-wrap gap-14 text-sm leading-loose">
          <nav aria-label="Produk">
            <b className="font-semibold text-white">Produk</b>
            <ul>
              <li><a href="#fitur" className="hover:text-white">Fitur</a></li>
              <li><a href="#harga" className="hover:text-white">Harga</a></li>
              <li><a href={SITE.docsUrl} className="hover:text-white">Panduan</a></li>
            </ul>
          </nav>
          <div>
            <b className="font-semibold text-white">Aplikasi</b>
            <ul>
              {APPS.map((app) => (
                <li key={app.name}>
                  {app.name}
                  {app.soon && <span className="text-[11px] text-[#F5D9AE]"> · segera</span>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <b className="font-semibold text-white">Hubungi kami</b>
            <ul className="mt-2.5 flex flex-col items-start gap-2.5 leading-tight">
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
          </div>
        </div>

        <p className="basis-full border-t border-[#3A342F] pt-6 text-xs text-[#A39A92]">
          Google Play dan logo Google Play adalah merek dagang Google LLC.
        </p>
      </div>
    </footer>
  );
}
