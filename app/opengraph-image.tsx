import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Carlton City Cleaning: home, business and construction site cleaning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/logo-primary-reverse.svg"),
    "base64",
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0e2a47",
          color: "#ffffff",
        }}
      >
        <img
          src={`data:image/svg+xml;base64,${logo}`}
          width={632}
          height={150}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
            A cleaner city, one space at a time.
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#d9ecff" }}>
            Home · Business · Construction site cleaning
          </div>
        </div>
        <div style={{ display: "flex", height: 12, width: 200, background: "#ffc233", borderRadius: 6 }} />
      </div>
    ),
    size,
  );
}
