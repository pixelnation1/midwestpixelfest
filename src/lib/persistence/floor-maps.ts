import { maps } from "@/content/festival";
export async function listPublicFloorMaps() {
  return maps
    .filter((m) =>
      /^\/festival\/[a-z0-9/_-]+\.(png|webp|jpe?g)$/i.test(m.image_url),
    )
    .map((m) => ({
      ...m,
      pins: m.pins.filter(
        (p) =>
          p.is_visible &&
          p.map_id === m.id &&
          [p.x_pct, p.y_pct].every(
            (n) => Number.isFinite(n) && n >= 0 && n <= 100,
          ),
      ),
    }));
}
