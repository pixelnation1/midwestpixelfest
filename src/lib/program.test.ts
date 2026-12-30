import test from "node:test";
import assert from "node:assert/strict";
import { days, interests, readPlan, selectListings } from "./program";
const a = { ...interests[0], id: "a", date: days[0], start: "10:45" };
const b = { ...a, id: "b", start: "09:00" };
const c = { ...a, id: "c", date: days[1], group: "Guests" };
const rows = [...interests, c, a, b];
test("days exclude activities with pending times and sort by start", () => {
  assert.deepEqual(selectListings(rows, days[0], "", null), [b, a]);
});
test("saved, interest and date filters intersect", () => {
  assert.deepEqual(selectListings(rows, days[1], "Guests", ["a", "c"]), [c]);
  assert.deepEqual(selectListings(rows, "", "", []), []);
});
test("ignore stale IDs and malformed picks", () => {
  assert.deepEqual(readPlan("{"), []);
  assert.deepEqual(readPlan('[null,"a","a",2]'), ["a"]);
  assert.deepEqual(selectListings(rows, "", "", ["old"]), []);
});
test("the weekend includes all interests after scheduled listings", () => {
  assert.deepEqual(selectListings(rows, "", "", null), [b, a, c, ...interests]);
  assert.equal(new Set(interests.map((x) => x.id)).size, interests.length);
});
