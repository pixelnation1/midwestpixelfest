export const appearanceDays = [
  "Either day",
  "Saturday, October 16",
  "Sunday, October 17",
  "Both days",
  "To be discussed",
] as const;
export const guestTracks = {
  talent: { category: "", title: "Guest appearance" },
  agency: { category: "", title: "Agency submission" },
  author: { category: "Author", title: "Author program" },
  voice: { category: "Voice talent", title: "Voice talent" },
  actor: { category: "Actor", title: "Actor appearance" },
  creator: { category: "Creator", title: "Creator appearance" },
} as const;
export function guestTrack(value: unknown) {
  return typeof value === "string" && Object.hasOwn(guestTracks, value)
    ? (value as keyof typeof guestTracks)
    : "talent";
}
export const guestActions = ["tickets", "updates", "inquiry_start"] as const;
export type GuestAction = (typeof guestActions)[number];
