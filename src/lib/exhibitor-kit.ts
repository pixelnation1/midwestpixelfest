export function kitLink(id?: string) {
  const path = id ? "/exhibitors/" + encodeURIComponent(id) : "/exhibitors";
  return path + "?utm_source=partner&utm_campaign=vendor" +
    (id ? "&exhibitor=" + encodeURIComponent(id) : "");
}
export function artPath(id: string | undefined, size: "square" | "wide", voice: "invite" | "spotlight") {
  return "/exhibitor-kit/art?size=" + size + "&voice=" + voice +
    (id ? "&profile=" + encodeURIComponent(id) : "");
}
