import { describe, it, expect } from "vitest";
import { pick } from "../src/lib/rules";
const all = new Set([1, 2, 3, 4, 5, 6, 7, 8]);
describe("allocation rules", () => {
  it("assigns 3 distinct providers per service", () => {
    for (const s of [1, 2, 3]) expect(new Set(pick(s, all, 0)!.ids).size).toBe(3);
  });
  it("rotates", () => {
    expect(pick(1, all, 0)!.ids).toEqual([1, 2, 3]);
    expect(pick(1, all, 3)!.ids).toEqual([1, 4, 2]);
  });
  it("holds the lead if a mandatory provider is unavailable", () => {
    expect(pick(3, new Set([1, 2, 3]), 0)).toBeNull();
  });
});
