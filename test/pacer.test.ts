import { describe, expect, it } from "vitest";
import { charsToReveal, safeCut } from "../src/pacer.js";

describe("charsToReveal", () => {
  it("reveals at the base rate with a small backlog", () => {
    expect(charsToReveal(10, 100, false, { baseCps: 50 })).toBe(5);
  });
  it("speeds up to keep the lag bounded", () => {
    // 3000 chars behind, max lag 1.5s → 2000 cps → 200 chars in 100ms
    expect(charsToReveal(3000, 100, false, { baseCps: 50, maxLagMs: 1500 })).toBe(200);
  });
  it("drains fast once the stream is done and never overshoots", () => {
    expect(charsToReveal(100, 125, true)).toBe(50);
    expect(charsToReveal(3, 1000, false)).toBe(3);
    expect(charsToReveal(0, 100, false)).toBe(0);
  });
});

it("safeCut keeps emoji whole", () => {
  const s = "hi 👋!";
  expect(safeCut(s, 4)).toBe(5);
  expect(safeCut(s, 2)).toBe(2);
});
