import { authors, appearances } from "@/content/festival";
export async function listPublicInvitedAuthors() {
  return authors.filter((author) =>
    appearances.some((guest) => guest.slug === author.guest_slug),
  );
}
