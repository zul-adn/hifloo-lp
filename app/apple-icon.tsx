import { ImageResponse } from "next/og";

import { smileSvg, svgDataUri } from "@/lib/logo-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(smileSvg())} width={112} height={112} alt="" />
      </div>
    ),
    size,
  );
}
