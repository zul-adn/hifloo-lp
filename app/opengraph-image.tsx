import { ImageResponse } from "next/og";

import { logoSvg, svgDataUri } from "@/lib/logo-paths";

export const alt = "Hifloo — atur bisnismu, terintegrasi dalam satu platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dibuat saat build, jadi tidak perlu menyimpan berkas gambar di repo. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#D13B22",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(logoSvg("onBrand"))} width={203} height={60} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              maxWidth: 900,
            }}
          >
            Atur bisnismu, terintegrasi dalam satu platform.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#FFE3DA", maxWidth: 820 }}>
            Penjualan, persediaan, karyawan, dan pesanan online dalam satu sistem.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 24, color: "#FFE3DA" }}>
          <span>Gratis untuk 1 outlet</span>
          <span style={{ color: "#FFC53D" }}>·</span>
          <span>Jalan tanpa internet</span>
          <span style={{ color: "#FFC53D" }}>·</span>
          <span>hifloo.com</span>
        </div>
      </div>
    ),
    size,
  );
}
