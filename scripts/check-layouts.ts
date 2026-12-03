// Self-check for src/data/keyboards.ts: no row overflows its board, MacBook rows are all
// exactly 14.5u wide, and no key code appears twice on one board.
// Run: node scripts/check-layouts.ts
import assert from "node:assert/strict";
import { layouts } from "../src/data/keyboards.ts";

for (const l of layouts) {
  const seen = new Set<string>();
  l.rows.forEach((row, i) => {
    let width = 0;
    for (const item of row.items) {
      if ("gap" in item) width += item.gap;
      else if ("stack" in item) { width += 1; item.stack.forEach((k) => (assert(!seen.has(k.code), `${l.id}: duplicate ${k.code}`), seen.add(k.code))); }
      else { width += item.w ?? 1; assert(!seen.has(item.code), `${l.id}: duplicate ${item.code}`); seen.add(item.code); }
    }
    assert(width <= l.units, `${l.id} row ${i} is ${width}u, board is ${l.units}u`);
    if (l.id === "mac" && row.items.length) assert.equal(width, 14.5, `mac row ${i} is ${width}u`);
  });
  console.log(`${l.id}: ${seen.size} keys OK`);
}
