import { SITE } from "@/lib/site";

function PlayMark({ className = "" }: { className?: string }) {
  return (
    <svg width="26" height="28" viewBox="0 0 30 33" aria-hidden="true" className={className}>
      <path d="M1 1 17 16.5 1 32Z" fill="#00A0FF" />
      <path d="M1 1 22 12.6 17 16.5Z" fill="#00D46A" />
      <path d="M1 32 17 16.5 22 20.4Z" fill="#FF3A44" />
      <path d="M22 12.6 29 16.5 22 20.4 17 16.5Z" fill="#FFC107" />
    </svg>
  );
}

/** Tombol hitam "TERSEDIA DI Google Play" seperti di canvas. */
export default function PlayBadge({ className = "", small = false }: { className?: string; small?: boolean }) {
  return (
    <a
      href={SITE.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Unduh hifloo POS di Google Play"
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-[10px] border border-[#5F5A55] bg-black pl-3.5 pr-[18px] text-white transition-colors hover:bg-ink ${
        small ? "h-[46px]" : "h-[52px]"
      } ${className}`}
    >
      <PlayMark />
      <span className="text-left">
        <small className="block text-[10px] leading-[1.1] tracking-[0.06em]">TERSEDIA DI</small>
        <b className={`block font-medium leading-[1.15] tracking-[-0.01em] ${small ? "text-[17px]" : "text-[19px]"}`}>Google Play</b>
      </span>
    </a>
  );
}

/** Pengganti lencana untuk aplikasi yang belum terbit — bukan lencana Google, jadi tidak bisa diklik. */
export function PlaySoon({ name }: { name: string }) {
  return (
    <span
      className="inline-flex h-11 items-center gap-2.5 rounded-[10px] border border-dashed border-[#CFC8C0] px-4 text-ink-3"
      aria-label={`${name} segera hadir di Google Play`}
    >
      <PlayMark className="h-5 w-[18px] opacity-60" />
      <span className="text-[13px] leading-tight">
        <span className="block text-[10px] tracking-[0.06em]">SEGERA DI</span>
        <b className="font-semibold text-ink">Google Play</b>
      </span>
    </span>
  );
}
