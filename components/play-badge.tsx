import Image from "next/image";

import { SITE } from "@/lib/site";

/**
 * Lencana resmi "Dapatkan di Google Play" (versi Indonesia, dari
 * play.google.com/intl/en_us/badges). Jangan diubah warnanya atau dipotong:
 * pedoman merek Google meminta lencana dipakai apa adanya. Berkasnya sudah
 * membawa ruang kosong di sekelilingnya, jadi tingginya tampak lebih besar
 * dari tombol di sebelahnya — itu disengaja.
 */
export default function PlayBadge({ className = "h-[60px] w-auto" }: { className?: string }) {
  return (
    <a
      href={SITE.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Dapatkan hifloo POS di Google Play"
      className="inline-block shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Image
        src="/images/google-play-badge.png"
        alt="Dapatkan di Google Play"
        width={646}
        height={250}
        className={className}
      />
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
      <svg width="18" height="20" viewBox="0 0 30 33" aria-hidden="true" className="opacity-60">
        <path d="M1 1 17 16.5 1 32Z" fill="#00A0FF" />
        <path d="M1 1 22 12.6 17 16.5Z" fill="#00D46A" />
        <path d="M1 32 17 16.5 22 20.4Z" fill="#FF3A44" />
        <path d="M22 12.6 29 16.5 22 20.4 17 16.5Z" fill="#FFC107" />
      </svg>
      <span className="text-[13px] leading-tight">
        <span className="block text-[10px] tracking-[0.06em]">SEGERA DI</span>
        <b className="font-semibold text-ink">Google Play</b>
      </span>
    </span>
  );
}
