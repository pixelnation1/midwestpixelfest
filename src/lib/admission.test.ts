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
