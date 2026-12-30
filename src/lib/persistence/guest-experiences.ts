import { appearances } from "@/content/festival";
import type { GuestSessionType } from "@/lib/guest-experiences/model";
export async function listPublicGuestExperiences() {
  return appearances;
}
export async function getPublicGuestExperienceBySlug(slug: string) {
  return appearances.find((g) => g.slug === slug) ?? null;
}
export const guestSessionLabel = (type: GuestSessionType): string => {
  switch (type) {
    case "autograph":
      return "Autograph signing";
    case "photo_op":
      return "Professional photo op";
    case "selfie":
      return "Selfie opportunity";
    case "meet_and_greet":
      return "Meet & greet";
  }
};

export function formatGuestSessionTime(value: string): string {
  const trimmed = value.slice(0, 5);
  const [h, m] = trimmed.split(":").map(Number);
  if (!Number.isInteger(h) || !Number.isInteger(m)) return value;
  const hour = h % 12 || 12;
  return hour + ":" + String(m).padStart(2, "0") + " " + (h < 12 ? "AM" : "PM");
}
