import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Netral hangat keluarga Hifood — semua pasangan di bawah lolos WCAG AA.
        ink: "#1A1714", // judul
        "ink-2": "#3F3A35", // teks isi        (11:1 di atas putih)
        "ink-3": "#625B54", // teks redup      (6.4:1 di atas putih)
        line: "#E8E4DF", // garis rambut
        paper: "#FFFFFF",
        "paper-2": "#F5F3F0", // pita selang-seling
        "paper-warm": "#FFF6F2", // latar hero
        // Merah merek Hifloo (sama dengan aplikasi kasir). Teks putih di atasnya 4.6:1.
        accent: "#D13B22",
        "accent-2": "#B8321C", // hover tombol & tautan kecil (6:1 di atas putih)
        "accent-soft": "#FFF1EC",
        sun: "#FFC53D", // kuning "hi" di logo — hanya di atas latar gelap/merah
        success: "#15803D",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        // Huruf layar Hifloo Mini Display (firmware memakai Inter).
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.25rem, 1.4rem + 3.6vw, 4rem)", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
        title: ["clamp(1.75rem, 1.2rem + 2.1vw, 2.75rem)", { lineHeight: "1.12", letterSpacing: "-0.022em" }],
      },
      maxWidth: {
        prose: "34rem",
        shell: "72rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
