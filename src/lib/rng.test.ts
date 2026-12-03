import { describe, expect, it } from "vitest";
import { createRng, hashString, mulberry32, randomInt, shuffle } from "./rng";

describe("mulberry32", () => {
  it("is deterministic for the same seed", () => {
    const a = mulberry32(12345);
    const b = mulberry32(12345);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("returns values in [0, 1)", () => {
    const rng = mulberry32(7);
    for (let index = 0; index < 100; index += 1) {
      const value = rng();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe("hashString", () => {
  it("is stable and varies with input", () => {
    expect(hashString("2026-09-16")).toBe(hashString("2026-09-16"));
    expect(hashString("2026-09-16")).not.toBe(hashString("2026-09-17"));
  });
});

describe("createRng", () => {
  it("accepts string seeds deterministically", () => {
    const a = createRng("daily-2026-09-16");
    const b = createRng("daily-2026-09-16");
    expect(a()).toBe(b());
  });
});

describe("randomInt", () => {
  it("stays within the inclusive bounds", () => {
    const rng = mulberry32(99);
    for (let index = 0; index < 200; index += 1) {
      const value = randomInt(rng, 3, 9);
      expect(value).toBeGreaterThanOrEqual(3);
      expect(value).toBeLessThanOrEqual(9);
    }
  });

  it("returns min when the range is empty", () => {
    expect(randomInt(mulberry32(1), 5, 5)).toBe(5);
  });
});

describe("shuffle", () => {
  it("keeps every item and is deterministic", () => {
    const items = [1, 2, 3, 4, 5];
    const first = shuffle(items, mulberry32(42));
    const second = shuffle(items, mulberry32(42));
    expect(first).toEqual(second);
    expect([...first].sort((a, b) => a - b)).toEqual(items);
  });
});
