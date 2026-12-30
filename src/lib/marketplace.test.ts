import test from "node:test";
import assert from "node:assert/strict";
import {
  foundingActive,
  preferredSpace,
  spacePrice,
  vendorChannel,
} from "./marketplace";
import { vendorSpaces } from "./vendors";
import { POST } from "../app/vendors/apply/activity/route";
test("founding deadline follows Emporia local time", () => {
  assert.equal(foundingActive(new Date("2027-05-01T04:59:59Z")), true);
  assert.equal(foundingActive(new Date("2027-05-01T05:00:00Z")), false);
});
test("five rates including premium without introductory discount", () => {
  assert.deepEqual(
    vendorSpaces.map((s) => spacePrice(s, true)),
    [75, 175, 225, 350, 450],
  );
  assert.deepEqual(
    vendorSpaces.map((s) => spacePrice(s, false)),
    [100, 200, 250, 375, 450],
  );
});
test("booth preferences are constrained by application", () => {
  assert.equal(preferredSpace("Vendor Hall", "artistAlley"), undefined);
  assert.equal(preferredSpace("Vendor Hall", ["corner10x10"]), undefined);
  assert.equal(preferredSpace("Vendor Hall", "double10x20")?.id, "double10x20");
  assert.equal(
    preferredSpace("Artist Alley", "double10x20")?.id,
    "artistAlley",
  );
  for (const s of vendorSpaces)
    assert.equal(preferredSpace("Cosplay Creator / Vendor", s.id)?.id, s.id);
});
test("activity accepts only same-origin category labels", () => {
  const post = (channel: string, origin = "same-origin") =>
    POST(
      new Request("https://example.org", {
        method: "POST",
        headers: { "sec-fetch-site": origin, "x-mpf-channel": channel },
      }),
    ).status;
  assert.equal(post(vendorChannel("Vendor Hall")), 204);
  assert.equal(post("unknown"), 400);
  assert.equal(post("artist", "cross-site"), 400);
});
