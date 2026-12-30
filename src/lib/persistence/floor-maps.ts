import { maps } from "@/content/festival";
export async function listPublicFloorMaps() {
  return maps.filter((m) =>
    /^\/festival\/[a-z0-9/_-]+\.(png|webp|jpe?g)$/i.test(m.image_url),
  );
}
