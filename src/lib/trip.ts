import { confirmedVenue as venue } from "./site";
export const address =
  venue.streetAddress +
  ", " +
  venue.city +
  ", " +
  venue.region +
  " " +
  venue.postalCode;
export const parking =
  "https://www.emporia.edu/student-life/police-safety/parking-campus/";
export const campus = "https://www.hornet365.com/maps";
export const union =
  "https://sites.google.com/g.emporia.edu/virtual-campus-explorer/buildings-locations/memorial-union/second-floor";
export const origins = [
  "Kansas City, MO",
  "Wichita, KS",
  "Oklahoma City, OK",
  "Topeka, KS",
  "Lawrence, KS",
  "Manhattan, KS",
  "Omaha, NE",
  "Springfield, MO",
];
export function directions(destination = address, origin = "") {
  const params = new URLSearchParams({ api: "1", destination });
  if (origin) params.set("origin", origin);
  return "https://www.google.com/maps/dir/?" + params;
}
export const stays = [
  {
    name: "Hampton Inn Emporia",
    address: "2900 Eaglecrest Dr., Emporia, KS 66801",
    phone: "620-412-9040",
    url: "https://www.hilton.com/en/hotels/empwehx-hampton-emporia/",
    listing: "https://visitemporia.com/place/hampton-inn-suites/",
  },
  {
    name: "Holiday Inn Express & Suites Emporia Northwest",
    address: "3007 W. 18th Ave., Emporia, KS 66801",
    phone: "620-343-1111",
    url: "https://www.ihg.com/holidayinnexpress/hotels/us/en/emporia/empex/hoteldetail",
    listing: "https://visitemporia.com/place/holiday-inn-express-and-suites/",
  },
  {
    name: "Best Western Emporia Inn",
    address: "2836 W. 18th Ave., Emporia, KS 66801",
    phone: "620-255-0933",
    url: "https://www.bestwestern.com/en-us/book/hotel/emporia/best-western-emporia-inn/17146",
    listing: "https://visitemporia.com/place/comfort-inn/",
  },
];
