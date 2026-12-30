import { event, site } from "./site";
export function remainingFrom(now: number) {
  const target = Date.parse(event.startDate);
  const mins = Math.max(0, Math.ceil((target - now) / 60000));
  return {
    days: Math.floor(mins / 1440),
    hours: Math.floor(mins / 60) % 24,
    minutes: mins % 60,
    started: now >= target,
    ended: now >= Date.parse(event.endDate),
  };
}
export function calendar() {
  const last = new Date(event.endDate.slice(0, 10) + "T00:00:00Z");
  last.setUTCDate(last.getUTCDate() + 1);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Midwest Pixel Fest//Festival//EN",
    "BEGIN:VEVENT",
    "UID:2027-weekend@midwestpixelfest.com",
    "DTSTAMP:20261229T000000Z",
    "DTSTART;VALUE=DATE:" + event.startDate.slice(0, 10).replaceAll("-", ""),
    "DTEND;VALUE=DATE:" + last.toISOString().slice(0, 10).replaceAll("-", ""),
    "SUMMARY:Midwest Pixel Fest 2027",
    "LOCATION:Webb Hall\\, ESU Memorial Union\\, 1331 Market St\\, Emporia KS 66801",
    "DESCRIPTION:Check the website for current hours and programming.",
    "URL:" + site.organizerUrl,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
