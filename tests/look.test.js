import { describe, it, expect } from "vitest";
import { SKY, SUN_COLOR, SUN_INTENSITY, SUN_ELEVATION_DEG, NIGHT, skyForMonth } from "../src/city/look.js";

describe("month lighting values", () => {
  it("has one value per month for every lighting track", () => {
    [SKY, SUN_COLOR, SUN_INTENSITY, SUN_ELEVATION_DEG, NIGHT].forEach((track) => expect(track).toHaveLength(12));
  });

  it("makes December full night", () => {
    expect(NIGHT[11]).toBe(1);
    expect(skyForMonth(11)).toBe("#141a33");
  });

  it("clamps out-of-range months", () => {
    expect(skyForMonth(-3)).toBe(SKY[0]);
    expect(skyForMonth(40)).toBe(SKY[11]);
  });
});
