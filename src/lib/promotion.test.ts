import test from "node:test";
import assert from "node:assert/strict";
import { cards, channel, landingChannel, section, readSignal } from "./promotion";
import { POST } from "../app/festival-activity/route";
import { createPageMetadata } from "./seo";
import { buildSiteGraphJsonLd, buildArticleJsonLd } from "./structured-data";
test("sections use fixed cards and never include private data", () => {
  assert.equal(section("/guests/test"), "guests");
  assert.equal(section("/exhibitors/id"), "exhibitors");
  assert.equal(section("/__proto__"), "festival");
  for (const key of Object.keys(cards)) {
    const meta = createPageMetadata({
      title: key,
      description: "Test",
      path: "/" + key,
    });
    for (const v of [meta.openGraph, meta.twitter])
      assert.match(
        JSON.stringify(v?.images),
        new RegExp("/share/" + key + '"'),
      );
  }
});
test("event graph includes the confirmed venue and checkout without implying free general admission", () => {
  const graph = buildSiteGraphJsonLd()["@graph"] as Record<string, unknown>[];
  const events = graph.filter((g) => g["@type"] === "Event");
  assert.equal(events.length, 1);
  assert.match(JSON.stringify(events), /1331 Market/);
  assert.match(JSON.stringify(events), /ticketleap/);
  assert.doesNotMatch(JSON.stringify(events), /"price":"0"/);
});
test("news has an article image and named publisher", () => {
  const obj = buildArticleJsonLd({
    slug: "sample",
    title: "News",
    excerpt: "test",
    publishedAt: "2026-12-29",
  });
  assert.match(JSON.stringify(obj.image), /share\/news/);
  assert.match(JSON.stringify(obj.publisher), /Midwest Pixel Fest/);
});
test("only predefined traffic labels are recorded", () => {
  assert.equal(channel("FACEBOOK"), "facebook");
  assert.equal(channel("qa@example.com"), "direct");
  const h = new Headers({
    "x-mpf-stage": "ticketleap_click",
    "x-mpf-page": "tickets",
    "x-mpf-source": "share",
  });
  assert.deepEqual(readSignal(h), {
    stage: "ticketleap_click",
    page: "tickets",
    source: "share",
  });
  const post = () =>
    POST(
      new Request("https://example.com/festival-activity", {
        method: "POST",
        headers: h,
      }),
    ).status;
  assert.equal(post(), 400);
  h.set("sec-fetch-site", "same-origin");
  assert.equal(post(), 204);
  h.set("x-mpf-stage", "signup_accepted");
  assert.equal(post(), 400);
  h.set("x-mpf-stage", "purchase");
  assert.equal(post(), 400);
  h.set("x-mpf-stage", "ticket_link");
  h.set("x-mpf-source", "qa@example.com");
  assert.equal(post(), 400);
});
test("Checkout tracking accepts only defined ticket categories", () => {
  const h = new Headers({
    "x-mpf-stage": "ticketleap_click",
    "x-mpf-page": "tickets",
    "x-mpf-source": "share",
    "x-mpf-selection": "family",
  });
  assert.equal(readSignal(h)?.selection, "family");
  h.set("x-mpf-stage", "ticket_page");
  assert.equal(readSignal(h), null);
  h.set("x-mpf-stage", "ticketleap_click");
  h.set("x-mpf-selection", "someone@example.com");
  assert.equal(readSignal(h), null);
});

test("campaign labels are restricted and checkout clicks remain distinct from purchases", () => {
  const headers = new Headers({
    "x-mpf-stage": "group_plan",
    "x-mpf-page": "tickets",
    "x-mpf-source": "instagram",
    "x-mpf-campaign": "family",
  });
  assert.equal(readSignal(headers)?.campaign, "family");
  headers.set("x-mpf-campaign", "person@example.com");
  assert.equal(readSignal(headers), null);
});

test("search referrals and ad labels do not expose query text or click identifiers", () => {
  const google = "https://www.google.com/search?q=private";
  assert.equal(landingChannel("", google), "google");
  assert.equal(landingChannel("", "https://bing.com/"), "bing");
  assert.equal(landingChannel("?utm_source=email", google), "email");
  assert.equal(landingChannel("?gclid=private", google), "paid");
  assert.equal(landingChannel("?utm_medium=cpc&utm_source=google", ""), "paid");
  assert.equal(landingChannel("", "https://google.com.invalid"), null);
  assert.equal(landingChannel("", ""), null);
});
test("form response signals are scoped and never purchases", () => {
  const h = new Headers({"x-mpf-stage":"vendor_form_success","x-mpf-source":"google","x-mpf-page":"vendors"});
  assert.equal(readSignal(h)?.stage, "vendor_form_success");
  h.set("x-mpf-stage","sponsor_form_success");
  assert.equal(readSignal(h), null);
  h.set("x-mpf-page","sponsors");
  assert.equal(readSignal(h)?.stage, "sponsor_form_success");
  h.set("x-mpf-stage","purchase");
  assert.equal(readSignal(h), null);
});

import { kitLink, artPath } from "./exhibitor-kit";
test("exhibitor links distinguish profiles and carry only public campaign data", () => {
  const u = new URL(kitLink("sample-shop"), "https://midwestpixelfest.com");
  assert.equal(u.pathname, "/exhibitors/sample-shop");
  assert.equal(u.searchParams.get("exhibitor"), "sample-shop");
  assert.equal(u.searchParams.get("utm_campaign"), "vendor");
  assert.equal(u.searchParams.get("utm_source"), "partner");
  assert.ok(!kitLink().includes("exhibitor="));
  assert.equal(section("/exhibitor-kit"), "exhibitors");
  assert.notEqual(artPath("sample-shop","wide","invite"),artPath("sample-shop","wide","spotlight"));
});
test("unpublished profile visits cannot generate referral counts", () => {
  const headers = {"sec-fetch-site":"same-origin","x-mpf-page":"exhibitors","x-mpf-stage":"exhibitor_visit","x-mpf-source":"partner","x-mpf-campaign":"vendor","x-mpf-exhibitor":"unpublished@example.com"};
  assert.equal(POST(new Request("https://example.com/festival-activity",{method:"POST",headers})).status,400);
});
