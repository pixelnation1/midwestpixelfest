import { test } from "node:test";
import assert from "node:assert/strict";
import { remainingFrom, calendar } from "./weekend";
import { assets, kit } from "./press";
test("Countdown uses Central time and rounds the last minute up", () => {
  const open = Date.parse("2027-10-16T15:00:00Z");
  assert.equal(remainingFrom(open - 1).minutes, 1);
  assert.equal(remainingFrom(open - 86400000).days, 1);
  assert.equal(remainingFrom(open).started, true);
  assert.equal(remainingFrom(Date.parse("2027-10-17T21:59:59Z")).ended, false);
  assert.equal(remainingFrom(Date.parse("2027-10-17T22:00:00Z")).ended, true);
});
test("Weekend calendar spans two full days with an exclusive Monday end", () => {
  const rows = calendar().split("\r\n");
  assert.ok(rows.includes("DTSTART;VALUE=DATE:20271016"));
  assert.ok(rows.includes("DTEND;VALUE=DATE:20271018"));
  assert.ok(rows.includes("URL:https://midwestpixelfest.com"));
  assert.ok(rows.every((row) => Buffer.byteLength(row) <= 75));
});
test("Press resources have distinct portable filenames", () => {
  const files = [kit, ...assets.map(([name]) => name)];
  assert.equal(new Set(files).size, 11);
  for (const name of files) assert.match(name, /^[a-z0-9-]+\.[a-z]+$/);
});
