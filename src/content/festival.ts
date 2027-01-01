import {listings} from "@/lib/tournaments/series";
// Public, approved material only. Never add inbox records or applications here.
// Add reviewed website assets under public/festival and use site-relative URLs.
import type { PublicGuestExperience } from "@/lib/guest-experiences/model";
import type { PublicInvitedAuthor } from "@/lib/invited-authors/model";
import type { PublicFloorMap } from "@/lib/floor-map/model";
import type { PublicSponsorCard } from "@/lib/sponsor-ops/types";
import type { TournamentPublic } from "@/lib/tournaments/model";
import type { Listing } from "@/lib/program";

export type PublicVendorCard = {
  id: string;
  displayName: string;
  exhibitorType: "Vendor Hall" | "Artist Alley" | "Cosplay Creator / Vendor";
  category: string;
  shortDescription: string;
  logo: string | null;
  website: string | null;
  socialUrl: string | null;
  boothLocation: string | null;
  featured: boolean;
};

export const exhibitors: PublicVendorCard[] = [];
export const partners: PublicSponsorCard[] = [];
export const appearances: PublicGuestExperience[] = [];
export const authors: PublicInvitedAuthor[] = [];
export const competitions: TournamentPublic[] = listings({});
export const maps: PublicFloorMap[] = [];
export const sessions: (Listing & { date: string; start: string })[] = [];
