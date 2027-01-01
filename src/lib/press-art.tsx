import { ImageResponse } from "next/og";
import sharp from "sharp";

export async function pressArt(width: number, height: number) {
  const wide = width > height;
  const story = height > width;
  const scale = width / 1600;
  const sceneHeight = wide ? height : story ? 1040 : 675;
  const top = wide ? 0 : story ? 540 : 305;
  const scene = await sharp(process.cwd() + "/public/images/hero/prairie.webp")
    .resize(width, sceneHeight, { position: "right" })
    .png()
    .toBuffer();
  const night = "#09091c";
  const fade = wide
    ? "linear-gradient(90deg, #09091c 0%, rgba(9,9,28,0.9) 28%, rgba(9,9,28,0) 69%)"
    : "linear-gradient(180deg, #09091c 0%, rgba(9,9,28,0) 18%, rgba(9,9,28,0) 68%, #09091c 100%)";
  const size = wide ? 127 * scale : story ? 146 : 119;
  const card = new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width,
        height,
        backgroundColor: night,
        color: "#fffaf4",
        alignItems: wide ? "flex-start" : "center",
        padding: wide ? 84 * scale : story ? "244px 0 342px" : "46px 0 45px",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={"data:image/png;base64," + scene.toString("base64")}
        width={width}
        height={sceneHeight}
        style={{ position: "absolute", top, left: 0 }}
      />
      <div
        style={{
          position: "absolute",
          top,
          left: 0,
          width,
          height: sceneHeight,
          backgroundImage: fade,
        }}
      />
      <div
        style={{
          color: "#73edff",
          fontSize: wide ? 31 * scale : 32,
          letterSpacing: 5,
        }}
      >
        GAMING / COSPLAY / CARDS
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: wide ? "flex-start" : "center",
          marginTop: wide ? 134 * scale : story ? 45 : 24,
          fontSize: size,
          letterSpacing: -5,
          lineHeight: 0.98,
        }}
      >
        <div>MIDWEST</div>
        <div style={{ color: "#ffda51" }}>PIXEL FEST</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: wide ? "flex-start" : "center",
          marginTop: "auto",
          fontSize: wide ? 46 * scale : 60,
        }}
      >
        <div>OCTOBER 16–17, 2027</div>
        <div style={{ fontSize: wide ? 35 * scale : 42, marginTop: 10 }}>
          Webb Hall · Emporia, Kansas
        </div>
      </div>
    </div>,
    { width, height },
  );
  return sharp(await card.arrayBuffer())
    .jpeg({ quality: 94, chromaSubsampling: "4:4:4" })
    .toBuffer();
}
