import { test } from "node:test";
import assert from "node:assert/strict";
import { address, directions, origins, stays } from "./trip";
import { visitMapUrl, visitPlaces } from "../content/visit-emporia";
test("routes default to Memorial Union without requesting a location", () => {
  const params = new URL(directions()).searchParams;
  assert.equal(params.get("destination"), "1331 Market St., Emporia, KS 66801");
  assert.equal(params.has("origin"), false);
});
test("all city and hotel routes go to the venue", () => {
  for (const start of [...origins, ...stays.map((h) => h.address)]) {
    const params = new URL(directions(undefined, start)).searchParams;
    assert.equal(params.get("origin"), start);
    assert.equal(params.get("destination"), address);
  }
});
test("local stops have unique IDs and individual map destinations", () => {
  assert.equal(
    new Set(visitPlaces.map((p) => p.slug)).size,
    visitPlaces.length,
  );
  for (const p of visitPlaces)
    assert.equal(
      new URL(visitMapUrl(p)).searchParams.get("destination"),
      p.name + ", " + p.address,
    );
});
test("hotel contacts include direct and alternate listings", () => {
  for (const h of stays) {
    assert.match(h.phone, /^620-\d{3}-\d{4}$/);
    assert.notEqual(new URL(h.url).host, new URL(h.listing).host);
  }
});
