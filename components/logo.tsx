import { LOGO_COLORS, LOGO_DOT, LOGO_FLOO, LOGO_HI, LOGO_VIEWBOX, SMILE_VIEWBOX } from "@/lib/logo-paths";

type Props = {
  className?: string;
  /** `light` di atas putih, `onBrand` di atas merah atau gelap. */
  variant?: keyof typeof LOGO_COLORS;
  /** Teks untuk pembaca layar; kosongkan bila logo hanya hiasan. */
  title?: string;
};

/** Wordmark hifloo bersenyum. Tinggi diatur lewat className (lebar ikut rasio). */
export function Logo({ className = "h-7 w-auto", variant = "light", title = "hifloo" }: Props) {
  const c = LOGO_COLORS[variant];
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <path d={LOGO_HI} fill={c.hi} />
      <path d={LOGO_DOT} fill={c.hi} fillRule="evenodd" />
      <path d={LOGO_FLOO} fill={c.floo} />
    </svg>
  );
}

/** Tanda senyum saja (titik huruf i). */
export function Smile({ className = "h-8 w-8", color = "#FFFFFF" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={SMILE_VIEWBOX} className={className} aria-hidden="true">
      <path d={LOGO_DOT} fill={color} fillRule="evenodd" />
    </svg>
  );
}
