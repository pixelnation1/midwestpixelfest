import { days, type Listing } from "../program";
import { address } from "../trip";
import { event, siteUrl } from "../site";

export function dayStamp(item: Listing) {
  return item.date
    ? (item.date === days[0] ? "Sat 16" : "Sun 17") +
        " · " +
        (item.time || item.start || "Time pending")
    : "Time pending";
}

export function nextStart(items: Listing[], now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (key: string) => parts.find((p) => p.type === key)?.value;
  const day = [part("year"), part("month"), part("day")].join("-");
  const clock = part("hour") + ":" + part("minute");
  return items.find(
    (e) => e.date === day && e.start && e.start.slice(0, 5) >= clock,
  );
}

export function pocketGuide(items: Listing[]) {
  return [
    event.name,
    "October 16–17 · All times Central",
    "Webb Hall · Memorial Union · Second floor",
    address,
    "Planned opening: " + event.doorsLabel + " · Close: " + event.closeLabel,
    "Check on-site signs for changes.",
    "",
    "MY PICKS",
    ...items.map((x) =>
      [
        dayStamp(x) + " — " + x.title,
        x.note,
        new URL(x.href, siteUrl).href,
        "",
      ].join("\n"),
    ),
    ...(!items.length ? ["No activities saved."] : []),
    "",
    "Map & day guide: " + siteUrl + "/floor-map",
    "Schedule: " + siteUrl + "/schedule",
    "Parking: " + siteUrl + "/travel#parking",
    "Accessibility: " + siteUrl + "/attendee-services",
  ].join("\n");
}
