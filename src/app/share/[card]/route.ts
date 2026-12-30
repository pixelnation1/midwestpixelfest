import sharp from "sharp";
import { cards } from "@/lib/promotion";
import { generateShareImage } from "@/lib/share-image";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(cards).map((card) => ({ card }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ card: string }> },
) {
  const { card } = await params;
  if (!Object.hasOwn(cards, card)) return new Response(null, { status: 404 });
  const rendered = await generateShareImage(card as keyof typeof cards);
  const jpeg = await sharp(await rendered.arrayBuffer())
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
