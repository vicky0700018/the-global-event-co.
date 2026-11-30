import { describe, expect, it } from "vitest";
import { estimateBudget } from "@/lib/estimator";

describe("budget estimator", () => {
  it("matches the reference figures for 250 guests, 2 days, royal decor, live band", () => {
    const result = estimateBudget({
      guests: 250,
      days: 2,
      decor: "royal",
      entertainment: "live",
      hospitality: true,
      photoCoordination: true,
      shadowCrew: false,
    });
    expect(result.planning).toBe(210000);
    expect(result.decor).toBe(810000);
    expect(result.entertainment).toBe(320000);
    expect(result.addons).toBe(105000);
    expect(result.minRange).toBe(1300500);
    expect(result.maxRange).toBe(1661750);
  });

  it("adds a planning surcharge of 150 per guest above 300 guests", () => {
    const base = estimateBudget({
      guests: 300,
      days: 1,
      decor: "classic",
      entertainment: "dj",
      hospitality: false,
      photoCoordination: false,
      shadowCrew: false,
    });
    const larger = estimateBudget({
      guests: 400,
      days: 1,
      decor: "classic",
      entertainment: "dj",
      hospitality: false,
      photoCoordination: false,
      shadowCrew: false,
    });
    expect(larger.planning - base.planning).toBe(15000);
  });
});
