import { calendar } from "@/lib/weekend";
export const dynamic = "force-static";
export function GET() {
  return new Response(calendar(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="midwest-pixel-fest-2027.ics"',
    },
  });
}
