import test from "node:test";
import assert from "node:assert/strict";
import { guestTrack, guestTracks } from "./guest-path";
import { GUEST_CATEGORIES } from "./forms/options";
import { parseAndValidate } from "./forms/parse";
import { operationalEmailSubject } from "./forms/notification-copy";
import { POST } from "../app/guests/activity/route";
function inquiry(extra: Record<string, string> = {}) {
  const f = new FormData();
  for (const [k, v] of Object.entries({
    kind: "guest_inquiry",
    name: "Example",
    email: "test@example.com",
    category: "Actor",
    why: "Live reading",
    contactConsent: "on",
    ...extra,
  }))
    f.set(k, v);
  return parseAndValidate(f);
}
test("guest tracks only prefill supported categories", () => {
  for (const [k, v] of Object.entries(guestTracks)) {
    assert.equal(guestTrack(k), k);
    if (v.category) assert.ok(GUEST_CATEGORIES.includes(v.category));
  }
  for (const value of [null, ["voice"], "__proto__", "unknown"])
    assert.equal(guestTrack(value), "talent");
});
test("legacy guest submissions remain valid and agency details stay out of personal submissions", () => {
  const r = inquiry({ agency: "Unused" });
  assert.ok(r.ok && !r.spam);
  assert.equal(r.data.fields.agency, "");
});
test("agency requires a guest and valid dates", () => {
  assert.equal(inquiry({ representation: "agency" }).ok, false);
  assert.equal(inquiry({ availability: "Friday" }).ok, false);
  assert.equal(inquiry({ representation: "manager" }).ok, false);
  const r = inquiry({
    representation: "agency",
    stageName: "Sample Guest",
    agency: "Sample",
    availability: "Both days",
  });
  assert.ok(r.ok && !r.spam);
  assert.match(
    operationalEmailSubject("guest_inquiry", r.data.fields),
    /Agency/,
  );
  assert.equal(r.data.fields.availability, "Both days");
});
test("guest actions accept only fixed same-origin labels", () => {
  const send = (stage: string, site = "same-origin") =>
    POST(
      new Request("https://example.org", {
        method: "POST",
        headers: { "sec-fetch-site": site, "x-mpf-guest": stage },
      }),
    ).status;
  assert.equal(send("tickets"), 204);
  assert.equal(send("inquiry_submitted"), 400);
  assert.equal(send("updates", "cross-site"), 400);
});
