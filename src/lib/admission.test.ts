import test from "node:test";
import assert from "node:assert/strict";
import { emptyCounts, money, subtotal } from "./admission";
test("Ticketleap single pass subtotals before order fee", () => {
  for (const [id, amount] of Object.entries({
    weekend: "$31.60",
    saturday: "$21.40",
    sunday: "$16.30",
    kids: "$0.00",
  }))
    assert.equal(money(subtotal({ ...emptyCounts, [id]: 1 }).total), amount);
});
test("mixed passes and children", () => {
  assert.deepEqual(subtotal({ weekend: 2, saturday: 1, sunday: 1, kids: 3 }), {
    admission: 9500,
    fees: 590,
    total: 10090,
  });
});
test("weekend saves five dollars before fees", () => {
  assert.equal(
    subtotal({ ...emptyCounts, saturday: 1, sunday: 1 }).admission -
      subtotal({ ...emptyCounts, weekend: 1 }).admission,
    500,
  );
});
import { comparePasses, planPath, readPlan } from "./admission";
test("Family of four saves service fees as well as admission", () => {
  const group = { ...emptyCounts, weekend: 2, kids: 2 };
  assert.equal(subtotal(group).total, 6320);
  assert.equal(comparePasses(group).saved, 1220);
  assert.equal(comparePasses(group).pairs, 0);
});
test("Only matching days are swapped, within the per-pass limit", () => {
  const group = { saturday: 3, sunday: 2, weekend: 9, kids: 2 };
  const result = comparePasses(group);
  assert.deepEqual(result.switched, {
    saturday: 2,
    sunday: 1,
    weekend: 10,
    kids: 2,
  });
  assert.equal(
    subtotal(group).total - subtotal(result.switched).total,
    result.possible,
  );
  assert.equal(result.possible, 610);
  assert.equal(comparePasses(result.switched).pairs, 0);
});
test("Shared plans round trip counts and ignore malformed fragments", () => {
  const group = { saturday: 3, sunday: 2, weekend: 10, kids: 0 };
  assert.deepEqual(
    readPlan(new URL(planPath(group), "https://example.com").hash),
    group,
  );
  for (const hash of [
    "#weekend",
    "#plan=0-0-0-0",
    "#plan=11-2-0-0",
    "#plan=1-0-0--1",
    "#plan=0-0-0-1-extra",
  ])
    assert.equal(readPlan(hash), null);
});

import { groupOptions } from "./admission";
test("family comparison counts free kids and calculates the full group saving", () => {
  const choices = groupOptions(2, 3);
  assert.deepEqual(
    choices.map((p) => p.total),
    [6320, 4280, 3260],
  );
  assert.equal(choices[0].savings, 1220);
  assert.deepEqual(choices[1].counts, { ...emptyCounts, saturday: 2, kids: 3 });
  assert.equal(groupOptions(10, 10)[0].total, 31600);
});
test("comparison requires valid per-type quantities", () => {
  for (const [p, k] of [
    [0, 1],
    [1, 11],
    [11, 1],
    [1, -1],
    [1.5, 0],
  ])
    assert.deepEqual(groupOptions(p, k), []);
});
