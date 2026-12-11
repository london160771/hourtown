import { describe, it, expect } from "vitest";
import { roadDashes } from "../src/city/roads.js";
import { CITY_SIZE } from "../src/core/city/layout.js";
import { GRID } from "../src/core/city/config.js";

describe("road markings", () => {
  const dashes = roadDashes(CITY_SIZE, GRID);
  const road = CITY_SIZE.pitch - GRID.districtSize;

  it("puts every dash on a road, never on a district", () => {
    expect(dashes.length).toBeGreaterThan(0);
    dashes.forEach((d) => {
      const across = d.along === "z" ? d.x : d.z;
      const steps = (across + road / 2) / CITY_SIZE.pitch;
      expect(steps).toBeCloseTo(Math.round(steps));
    });
  });

  it("keeps dashes inside the island", () => {
    dashes.forEach((d) => {
      expect(d.x).toBeGreaterThan(0);
      expect(d.x).toBeLessThan(CITY_SIZE.width);
      expect(d.z).toBeGreaterThan(0);
      expect(d.z).toBeLessThan(CITY_SIZE.depth);
    });
  });
});
