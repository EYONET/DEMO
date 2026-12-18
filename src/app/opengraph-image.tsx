import { ImageResponse } from "next/og";

export const alt = "Crown Cleaning Solutions: professional cleaning for commercial and residential spaces";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a page link is shared in a message or on social media. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "#0b1a30",
          borderLeft: "16px solid #d1b66e",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 6, color: "#d1b66e", textTransform: "uppercase" }}>
          Denver and the Metro Area
        </div>
        <div style={{ marginTop: 28, fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
          Crown Cleaning Solutions
        </div>
        <div style={{ marginTop: 32, fontSize: 38, color: "#d8dde6" }}>
          Professional cleaning for your commercial and residential space
        </div>
      </div>
    ),
    { ...size },
  );
}
