import { ImageResponse } from "next/og";

import { smileSvg, svgDataUri } from "@/lib/logo-paths";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Tanda senyum hifloo di atas merah — sama dengan ikon aplikasi kasir. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#D13B22",
          borderRadius: 7,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(smileSvg())} width={22} height={22} alt="" />
      </div>
    ),
    size,
  );
}
