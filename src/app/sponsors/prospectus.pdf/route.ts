import { PDFDocument, StandardFonts, rgb, PDFName, PDFString } from "pdf-lib";
import QRCode from "qrcode";
import sharp from "sharp";
import { generateShareImage } from "@/lib/share-image";
import {
  getComparisonPackages,
  getComparisonBenefits,
  getPackageBenefit,
  packagePriceDisplay,
  availabilityLabel,
} from "@/lib/sponsorships";
import { highlights } from "@/lib/sponsor-guide";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export async function GET() {
  const doc = await PDFDocument.create();
  doc.setTitle("Midwest Pixel Fest 2027 | Sponsorship opportunities");
  doc.setAuthor("Midwest Pixel Fest");
  const regular = await doc.embedFont(StandardFonts.Helvetica),
    bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.04, 0.04, 0.14),
    white = rgb(1, 1, 1),
    teal = rgb(0.01, 0.36, 0.42),
    gold = rgb(1, 0.85, 0.31),
    pale = rgb(0.93, 0.96, 0.98);
  const url = site.organizerUrl + "/sponsors/inquiry?utm_source=qr";
  const card = await generateShareImage("festival");
  const image = await doc.embedJpg(
    await sharp(await card.arrayBuffer())
      .jpeg({ quality: 92 })
      .toBuffer(),
  );
  const qr = await doc.embedPng(await QRCode.toBuffer(url, { width: 600 }));
  const levels = getComparisonPackages();
  const name = (p: (typeof levels)[number]) => p.name.replace(" Sponsor", "");
  for (const pageNo of [1, 2]) {
    const page = doc.addPage([612, 792]);
    function text(
      value: string,
      x: number,
      y: number,
      size: number,
      color = ink,
      font = bold,
      width = 580 - x,
    ) {
      const fit = Math.min(
        size,
        (size * width) / font.widthOfTextAtSize(value, size),
      );
      if (fit < 8) throw new Error("Prospectus copy too wide: " + value);
      page.drawText(value, { x, y, size: fit, color, font });
    }
    function rect(
      x: number,
      y: number,
      width: number,
      height: number,
      color = ink,
    ) {
      page.drawRectangle({ x, y, width, height, color });
    }
    rect(32, 734, 548, 26);
    text("MIDWEST PIXEL FEST   /   2027 SPONSORSHIP GUIDE", 44, 743, 10, gold);
    text("0" + pageNo + "   /   02", 522, 743, 10, white);
    if (pageNo === 1) {
      page.drawImage(image, { x: 32, y: 437, width: 548, height: 288 });
      text("Meet the people behind the games", 32, 400, 28);
      text(
        "On October 16–17, players, collectors, artists and cosplayers will gather for our first",
        32,
        372,
        14,
        ink,
        regular,
      );
      text(
        "convention in Webb Hall at Emporia State University’s Memorial Union. Choose how",
        32,
        352,
        14,
        ink,
        regular,
      );
      text(
        "your business joins the weekend, from a group thank-you to an on-site activity.",
        32,
        332,
        14,
        ink,
        regular,
      );
      levels.forEach((p, i) => {
        const y = 287 - i * 52;
        rect(32, y - 24, 548, 49, i % 2 ? white : pale);
        text(p.name, 44, y + 5, 15);
        text(packagePriceDisplay(p), 494, y + 5, 15, teal);
        text(
          highlights[p.id] ?? p.shortDescription,
          44,
          y - 13,
          11,
          ink,
          regular,
          524,
        );
      });
      text(
        "See the full benefit comparison and inquiry link on page 2.",
        32,
        38,
        12,
        teal,
      );
    } else {
      text("Compare sponsorship levels", 32, 692, 28);
      text(
        "Choose the recognition and activities that fit your goals.",
        32,
        668,
        14,
        ink,
        regular,
      );
      rect(32, 605, 548, 46);
      text("Benefit", 42, 625, 13, white);
      levels.forEach((p, i) => {
        const x = 236 + 68 * i;
        text(name(p), x, 632, 11, white, bold, 62);
        text(packagePriceDisplay(p), x, 616, 11, gold);
      });
      getComparisonBenefits().forEach((b, index) => {
        const y = 584 - index * 26;
        rect(32, y - 7, 548, 26, index % 2 ? white : pale);
        text(b.label, 40, y + 2, 10.5, ink, regular, 189);
        levels.forEach((p, i) => {
          const cell = getPackageBenefit(p, b.id);
          text(
            cell.label,
            236 + 68 * i,
            y + 2,
            10,
            cell.status === "included" ? teal : ink,
            cell.status === "included" ? bold : regular,
            61,
          );
        });
      });
      text(
        "Included is part of the level. Available requires approval and depends on space or timing.",
        32,
        267,
        12,
        ink,
        regular,
      );
      text(
        "Priority gives first consideration. A dash means the benefit is outside that level.",
        32,
        249,
        12,
        ink,
        regular,
      );
      text(
        "Naming rights and exclusivity require a separate written agreement.",
        32,
        231,
        12,
        ink,
        regular,
      );
      const status = levels
        .filter((p) => availabilityLabel(p.availability))
        .map((p) => name(p) + " " + availabilityLabel(p.availability))
        .join(" · ");
      text(
        status ||
          "Check midwestpixelfest.com/sponsors for current availability.",
        32,
        211,
        12,
        teal,
      );
      rect(32, 183, 548, 4, gold);
      text("Let’s plan your partnership", 32, 150, 23);
      text(
        "Share your goals, preferred level or custom idea.",
        32,
        125,
        13,
        ink,
        regular,
      );
      text(
        "An inquiry carries no financial commitment and reserves",
        32,
        105,
        13,
        ink,
        regular,
      );
      text("no benefits. We’ll follow up by email.", 32, 85, 13, ink, regular);
      text("midwestpixelfest.com/sponsors/inquiry", 32, 51, 16, teal);
      page.drawImage(qr, { x: 443, y: 34, width: 137, height: 137 });
      const link = doc.context.obj({
        Type: "Annot",
        Subtype: "Link",
        Rect: [32, 34, 580, 80],
        Border: [0, 0, 0],
        A: {
          S: "URI",
          URI: PDFString.of(
            site.organizerUrl + "/sponsors/inquiry?utm_source=partner",
          ),
        },
      });
      page.node.set(
        PDFName.of("Annots"),
        doc.context.obj([doc.context.register(link)]),
      );
    }
  }
  return new Response(new Uint8Array(await doc.save()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Midwest-Pixel-Fest-2027-Sponsorship.pdf"',
    },
  });
}
