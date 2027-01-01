import test from "node:test";
import assert from "node:assert/strict";
import {
  foundingActive,
  preferredSpace,
  spacePrice,
  vendorChannel,
} from "./marketplace";
import { artistAlleySetup, vendorFaqs, vendorSpaces } from "./vendors";
import { POST } from "../app/vendors/apply/activity/route";
test("founding deadline follows Emporia local time", () => {
  assert.equal(foundingActive(new Date("2027-05-01T04:59:59Z")), true);
  assert.equal(foundingActive(new Date("2027-05-01T05:00:00Z")), false);
});
test("Artist Alley publishes the planned setup without changing Vendor Hall sizes", () => {
  assert.equal(vendorSpaces[0].dimensions, artistAlleySetup.dimensions);
  assert.match(artistAlleySetup.summary, /8-foot table/);
  assert.match(artistAlleySetup.placementNote, /subject to venue and floor-plan approval/);
  assert.deepEqual(vendorSpaces.slice(1).map((s) => s.dimensions), ["10×10", "10×10", "10×20", "10×20"]);
  assert.ok(vendorFaqs.some((f) => f.question === "What is included in an Artist Alley space?" && f.answer.includes(artistAlleySetup.summary)));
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
import { estimate, quantity } from "./booth-plan";
const costs = {
  badges: "1",
  tables: "1",
  expenses: "50",
  sale: "25",
  cost: "10",
};
test("vendor budget adds requested extras, rounds orders up and handles rates", () => {
  const result = estimate(vendorSpaces[1], true, costs);
  assert.equal(result?.fixed, 26500);
  assert.equal(result?.orders, 18);
  assert.equal(result?.revenue, 45000);
  assert.equal(estimate(vendorSpaces[1], false, costs)?.fixed, 29000);
  assert.equal(estimate(vendorSpaces[4], true, costs)?.fixed, 54000);
  assert.equal(
    estimate(vendorSpaces[0], true, { ...costs, cost: "24.99" })?.orders,
    16500,
  );
});
test("unsupported add-ons and invalid costs never produce misleading revenue", () => {
  for (const value of ["-1", "1.5", "21", "", ["4"]])
    assert.equal(quantity(value, 20), null);
  assert.equal(
    estimate(vendorSpaces[0], true, { ...costs, tables: "11" }),
    null,
  );
  assert.equal(
    estimate(vendorSpaces[0], true, { ...costs, sale: "0" })?.orders,
    null,
  );
  assert.equal(
    estimate(vendorSpaces[0], true, { ...costs, cost: "25" })?.orders,
    null,
  );
});
