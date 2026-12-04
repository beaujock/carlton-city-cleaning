import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home screen icons do not support SVG, so render the brand app icon to PNG.
export default async function AppleIcon() {
  const icon = await readFile(
    join(process.cwd(), "public/brand/app-icon.svg"),
    "base64",
  );

  return new ImageResponse(
    (
      // Navy behind the icon so iOS's own corner mask shows no white corners.
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0e2a47" }}>
        <img src={`data:image/svg+xml;base64,${icon}`} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
