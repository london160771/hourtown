import { describe, it, expect } from "vitest";
import sample from "../src/data/sample-city.json";
import { tourStops, FINALE_TITLE, QUIET_LINE } from "../src/core/tour/stops.js";
import { postcardFacts } from "../src/core/postcard/facts.js";
import { slugFromLink, isSlug } from "../src/core/share/slug.js";
import { layoutCity } from "../src/core/city/layout.js";
import { statsThrough, seriesById, seriesHoursInMonth } from "../src/core/summary/selectors.js";
import { hoursText, displayHours } from "../src/core/format.js";
import { GRID } from "../src/core/city/config.js";

const emptyMonths = sample.months.map(() => ({ meetingHours: 0, focusHours: 0, cancelled: 0, travelDays: 0, series: [] }));
const quiet = { ...sample, sample: false, sortedBy: "rules", months: emptyMonths, series: [], netlify: null, report: null };

describe("year tour (flythrough)", () => {
  const stops = tourStops(sample);

  it("has one stop per month and ends on the Mayor's report", () => {
    expect(stops).toHaveLength(13);
    expect(stops.slice(0, 12).map((s) => s.month)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    expect(stops[12]).toMatchObject({ finale: true, title: FINALE_TITLE, text: sample.report, focus: null, month: 11 });
  });

  it("aims each month at its tallest tower and names its real hours", () => {
    const layout = layoutCity(sample);
    stops.slice(0, 12).forEach((stop) => {
      const tower = layout.items.find((item) => item.month === stop.month && item.type === "tower");
      expect(stop.focus).toEqual({ x: tower.x, z: tower.z });
      expect(stop.text).toContain(`${hoursText(sample.months[stop.month].meetingHours)} of meetings`);
      expect(stop.text).toContain(`${seriesById(sample, tower.seriesId).label} (${hoursText(seriesHoursInMonth(sample, tower.seriesId, stop.month))})`);
    });
  });

  it("stays truthful for an empty year: quiet lines and district centres", () => {
    const quietStops = tourStops(quiet);
    expect(quietStops[0]).toMatchObject({ text: QUIET_LINE, focus: { x: GRID.districtSize / 2, z: GRID.districtSize / 2 } });
    expect(quietStops[12].text).toBe(QUIET_LINE);
  });
});

describe("postcard facts", () => {
  it("reads the same numbers as the title card through the chosen month", () => {
    const facts = postcardFacts(sample, 5);
    const stats = statsThrough(sample, 5);
    expect(facts.through).toBe("Through Jun 2026");
    expect(facts.tiles.map((t) => t.value)).toEqual([String(displayHours(stats.meetingHours)), String(displayHours(stats.focusHours)), String(stats.cancelled), String(stats.deploys)]);
    expect(facts.source).toBe("sample");
  });

  it("shows the busiest month instead of deploys when Netlify isn't connected", () => {
    const withoutDistrict = { ...sample, sample: false, sortedBy: "ai", netlify: null };
    const facts = postcardFacts(withoutDistrict, 11);
    expect(facts.tiles[3].label).toBe("busiest month");
    expect(facts.source).toBe("ai");
    expect(postcardFacts(quiet, 11).tiles[3].value).toBe("—");
  });
});

describe("compare links", () => {
  const slug = "Abcdefgh2345";

  it("accepts a bare slug or a shared link", () => {
    expect(isSlug(slug)).toBe(true);
    expect(slugFromLink(slug)).toBe(slug);
    expect(slugFromLink(` https://hourtown.netlify.app/c/${slug} `)).toBe(slug);
    expect(slugFromLink(`/c/${slug}/?x=1`)).toBe(slug);
  });

  it("rejects anything else", () => {
    expect(slugFromLink("https://example.com/")).toBeNull();
    expect(slugFromLink("/c/short")).toBeNull();
    expect(slugFromLink(`/c/${slug}0`)).toBeNull();
    expect(slugFromLink(null)).toBeNull();
  });
});
