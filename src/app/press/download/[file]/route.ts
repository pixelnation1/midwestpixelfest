import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { zipSync } from "fflate";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import sharp from "sharp";
import { assets, blurb, credit, kit } from "@/lib/press";
import { generateShareImage } from "@/lib/share-image";
import { pressArt } from "@/lib/press-art";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [kit, ...assets.map(([file]) => file)].map((file) => ({ file }));
}
const logo = () => readFile(join(process.cwd(), "public", "logo.jpg"));
async function social() {
  const card = await generateShareImage("festival");
  return sharp(await card.arrayBuffer())
    .jpeg({ quality: 92, mozjpeg: true })
    .toBuffer();
}
async function sheet(flyer: boolean) {
  const doc = await PDFDocument.create();
  doc.setTitle(
    "Midwest Pixel Fest 2027 | " + (flyer ? "Community flyer" : "Media facts"),
  );
  doc.setAuthor("Midwest Pixel Fest");
  const page = doc.addPage([612, 792]);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.04, 0.04, 0.14),
    teal = rgb(0.01, 0.36, 0.42),
    gold = rgb(1, 0.85, 0.31),
    white = rgb(1, 1, 1);
  const line = (
    value: string,
    y: number,
    size: number,
    color = ink,
    x = 42,
    font = bold,
  ) => {
    if (font.widthOfTextAtSize(value, size) > 580 - x)
      throw Error("Text overflow: " + value);
    page.drawText(value, { x, y, size, color, font });
  };
  const rule = (y: number) =>
    page.drawRectangle({ x: 42, y, width: 528, height: 4, color: gold });
  if (flyer) {
    page.drawImage(await doc.embedJpg(await social()), {
      x: 32,
      y: 471,
      width: 548,
      height: 288,
    });
    line("FIND YOUR PEOPLE.", 410, 45);
    line("BRING YOUR DECK.", 357, 45, teal);
    rule(323);
    line(
      "Gaming   /   Cosplay   /   Artist Alley   /   Trading cards",
      282,
      19,
    );
    line("October 16–17, 2027", 231, 27);
    line("Webb Hall, Memorial Union", 198, 19);
    line("Emporia State University", 173, 17, ink, 42, regular);
    line("1331 Market St, Emporia, KS", 150, 17, ink, 42, regular);
    page.drawImage(
      await doc.embedPng(
        await QRCode.toBuffer(
          site.organizerUrl + "/?utm_source=qr&utm_medium=print",
          { width: 600 },
        ),
      ),
      { x: 400, y: 89, width: 180, height: 180 },
    );
    line("TICKETS & WEEKEND GUIDE", 89, 14, teal);
    line("midwestpixelfest.com", 56, 25);
  } else {
    page.drawRectangle({ x: 0, y: 646, width: 612, height: 146, color: ink });
    page.drawImage(await doc.embedJpg(await logo()), {
      x: 40,
      y: 668,
      width: 104,
      height: 104,
    });
    line("MEDIA  /  EVENT FACTS", 734, 12, gold, 166);
    line("Midwest Pixel Fest 2027", 690, 32, white, 166);
    line("OCTOBER 16–17, 2027    /    EMPORIA, KANSAS", 599, 17, teal);
    line("Webb Hall, second floor of Memorial Union", 558, 21);
    line(
      "Emporia State University, 1331 Market St, Emporia, KS 66801",
      531,
      15,
      ink,
      42,
      regular,
    );
    rule(501);
    line("FOR PUBLICATION", 459, 14, teal);
    let row = "",
      y = 426;
    for (const word of blurb.split(" ")) {
      if (regular.widthOfTextAtSize(row + word, 16) > 525) {
        line(row, y, 16, ink, 42, regular);
        y -= 23;
        row = "";
      }
      row += word + " ";
    }
    line(row, y, 16, ink, 42, regular);
    line("ORGANIZER & INTERVIEWS", 267, 14, teal);
    line("Nate Jobe and the Midwest Pixel Fest team", 237, 18);
    line(
      "Include your outlet, topic, preferred format and deadline.",
      211,
      15,
      ink,
      42,
      regular,
    );
    line("midwestpixelfest.com/press/inquiry", 183, 16, teal);
    rule(149);
    line("Tickets     midwestpixelfest.com/tickets", 108, 15);
    line("Updates   midwestpixelfest.com/news", 83, 15);
    line("Media      midwestpixelfest.com/press", 58, 15);
  }
  return doc.save();
}
async function generate(file: string): Promise<Uint8Array> {
  switch (file) {
    case "festival-listing.jpg":
      return pressArt(1600, 900);
    case "festival-display.jpg":
      return pressArt(1920, 1080);
    case "festival-square.jpg":
      return pressArt(1080, 1080);
    case "festival-story.jpg":
      return pressArt(1080, 1920);
    case "festival-logo.png":
      // Trace inside the black keyline surrounding the original gold ring.
      return sharp(await logo())
        .composite([
          {
            input: Buffer.from(
              '<svg width="1254" height="1254" xmlns="http://www.w3.org/2000/svg"><ellipse cx="625" cy="617" rx="610" ry="603"/></svg>',
            ),
            blend: "dest-in",
          },
        ])
        .png()
        .toBuffer();
    case "festival-logo.jpg":
      return logo();
    case "festival-social.jpg":
      return social();
    case "festival-flyer.pdf":
      return sheet(true);
    case "event-facts.pdf":
      return sheet(false);
    case "calendar-listing.txt":
      return new TextEncoder().encode(
        [
          "Midwest Pixel Fest 2027",
          blurb,
          "1331 Market St, Emporia, KS 66801",
          site.organizerUrl + "/tickets",
          "Media inquiries: " + site.organizerUrl + "/press/inquiry",
          credit,
        ].join("\r\n\r\n"),
      );
    case kit:
      return zipSync(
        Object.fromEntries(
          await Promise.all(
            assets.map(async ([name]) => [name, await generate(name)]),
          ),
        ),
        { level: 0 },
      );
    default:
      throw Error("Unknown asset");
  }
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const type =
    file === kit
      ? "application/zip"
      : assets.find(([name]) => file === name)?.[3];
  if (!type) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await generate(file)), {
    headers: {
      "Content-Type": type,
      "Content-Disposition": 'attachment; filename="' + file + '"',
    },
  });
}
