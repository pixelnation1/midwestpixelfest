import test from "node:test";
import assert from "node:assert/strict";
import { inquiryArea, inquiryTier } from "./sponsor-path";
import {
  sponsorshipPackages,
  sponsorshipOpportunities,
  levelFromQuery,
  packageInquiryLabel,
  NOT_SURE_LEVEL,
} from "./sponsorships";
import { POST } from "../app/sponsors/inquiry/activity/route";
test("all sponsor links retain the published selection", () => {
  for (const p of sponsorshipPackages) {
    assert.equal(levelFromQuery(p.id), packageInquiryLabel(p));
    assert.equal(inquiryTier(levelFromQuery(p.slug)), p.id);
  }
  assert.equal(inquiryTier(NOT_SURE_LEVEL), "unsure");
});
test("custom topics match inquiry fields", () => {
  for (const o of sponsorshipOpportunities)
    assert.equal(inquiryArea(o.id), o.name);
  assert.equal(inquiryArea(["gaming", "kids"]), undefined);
  assert.equal(inquiryArea("unexpected"), undefined);
});
test("sponsor tracking rejects untrusted categories and foreign origins", () => {
  const post = (tier: string, origin = "same-origin") =>
    POST(
      new Request("https://example.org", {
        method: "POST",
        headers: { "sec-fetch-site": origin, "x-mpf-tier": tier },
      }),
    ).status;
  assert.equal(post("silver"), 204);
  assert.equal(post("unsure"), 204);
  assert.equal(post("invalid"), 400);
  assert.equal(post("gold", "cross-site"), 400);
  assert.equal(inquiryTier("invalid"), "unselected");
});
import { matchesForBenefit } from "./sponsor-guide";
test("benefit finder distinguishes eligibility from excluded levels", () => {
  assert.deepEqual(
    matchesForBenefit("general_event_signage").map((p) => p.id),
    ["bronze", "silver", "gold", "presenting"],
  );
  assert.deepEqual(
    matchesForBenefit("on_site_brand_activation").map((p) => p.id),
    ["gold", "presenting"],
  );
  assert.deepEqual(
    matchesForBenefit("premier_placement").map((p) => p.id),
    ["presenting"],
  );
});
