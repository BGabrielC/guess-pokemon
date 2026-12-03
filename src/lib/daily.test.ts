import { describe, expect, it } from "vitest";
import { buildShareGrid, buildShareText, dailySeed, todayISO } from "./daily";

describe("todayISO", () => {
  it("formats a date as yyyy-mm-dd", () => {
    expect(todayISO(new Date("2026-09-16T23:30:00Z"))).toBe("2026-09-16");
  });
});

describe("dailySeed", () => {
  it("is stable for the same date and varies across dates", () => {
    expect(dailySeed("2026-09-16")).toBe(dailySeed("2026-09-16"));
    expect(dailySeed("2026-09-16")).not.toBe(dailySeed("2026-09-17"));
  });
});

describe("buildShareGrid", () => {
  it("renders one emoji per result", () => {
    expect(buildShareGrid([true, false, true, true, false])).toBe("🟩🟥🟩🟩🟥");
  });
});

describe("buildShareText", () => {
  it("includes the grid, score and url", () => {
    const text = buildShareText(
      "2026-09-16",
      [true, true, false],
      350,
      "https://guess.gabrielcutas.com",
    );
    expect(text).toContain("2026-09-16");
    expect(text).toContain("2/3 🟩🟩🟥");
    expect(text).toContain("Score: 350");
    expect(text).toContain("https://guess.gabrielcutas.com");
  });
});
