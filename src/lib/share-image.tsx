import { ImageResponse } from "next/og";
import sharp from "sharp";
import { cards } from "./promotion";
export const shareImageAlt =
  "Midwest Pixel Fest · October 16–17, 2027 · Webb Hall, Emporia, Kansas";
export const shareImageSize = { width: 1200, height: 630 };
export const shareImageContentType = "image/png";
export async function generateShareImage(key: keyof typeof cards = "festival") {
  const [line, accent] = cards[key];
  const art = await sharp(process.cwd() + "/public/images/hero/prairie.webp")
    .resize(1200, 630, { position: "right" })
    .composite([
      {
        input: Buffer.from(
          `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fade"><stop offset="0" stop-color="#09091c"/><stop offset=".34" stop-color="#09091c" stop-opacity=".97"/><stop offset=".55" stop-color="#09091c" stop-opacity=".72"/><stop offset=".78" stop-color="#09091c" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#fade)"/></svg>`,
        ),
      },
    ])
    .jpeg({ quality: 90 })
    .toBuffer();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#09091c",
        color: "#fffaf4",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={1200}
        height={630}
        src={"data:image/jpeg;base64," + art.toString("base64")}
        style={{ position: "absolute", left: 0, top: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "62px 60px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#73edff",
            fontWeight: 700,
            fontSize: 25,
            letterSpacing: 4,
          }}
        >
          {key === "festival"
            ? "GAMING  /  COSPLAY  /  CARDS"
            : "MIDWEST PIXEL FEST"}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: Math.max(line.length, accent.length) > 10 ? 76 : 94,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1.03,
          }}
        >
          <div style={{ display: "flex" }}>{line}</div>
          <div style={{ display: "flex", color: "#ffda51" }}>{accent}</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          <div style={{ display: "flex" }}>OCTOBER 16–17, 2027</div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 8 }}>
            Webb Hall · Emporia, Kansas
          </div>
        </div>
      </div>
    </div>,
    shareImageSize,
  );
}
