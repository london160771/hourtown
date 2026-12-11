import { describe, it, expect } from "vitest";
import sample from "../src/data/sample-city.json";
import { layoutCity } from "../src/core/city/layout.js";
import { cardFor } from "../src/core/city/cards.js";
import { towerHeight, houseHeight } from "../src/core/city/heights.js";
import { statsThrough, headlineInsight, monthRows } from "../src/core/summary/selectors.js";
import { yearTotals } from "../src/core/summary/totals.js";
import { displayHours } from "../src/core/format.js";

const EVERYDAY_LABELS = ["Gym", "Family dinner", "Haircut", "School pickup", "Errands"];
const everyday = {
  ...sample,
  series: [...sample.series, ...EVERYDAY_LABELS.map((label, k) => ({ id: `p${k}`, label, category: k % 2 ? "other" : "personal", totalHours: 12 }))],
  months: sample.months.map((m) => ({ ...m, series: [...m.series, ...EVERYDAY_LABELS.map((_, k) => ({ id: `p${k}`, hours: 1 + k }))] })),
};

describe("city layout (FR-CITY-001/002)", () => {
  it("is identical across three runs", () => {
    const runs = [layoutCity(sample), layoutCity(sample), layoutCity(sample)];
    expect(runs[1]).toEqual(runs[0]);
    expect(runs[2]).toEqual(runs[0]);
  });

  it("renders every object type for the sample city", () => {
    const types = new Set(layoutCity(sample).items.map((i) => i.type));
    expect([...types].sort()).toEqual(["beach", "park", "ruins", "tower"]);
    expect(layoutCity(sample).sites).toHaveLength(4);
  });

  it("never uses more than nine lots in a district", () => {
    [sample, everyday].forEach((summary) => {
      const layout = layoutCity(summary);
      for (let month = 0; month < 12; month += 1) {
        const lots = new Set(layout.items.filter((i) => i.month === month).map((i) => i.lot || `${i.x}:${i.z}`));
        expect(lots.size).toBeLessThanOrEqual(9);
      }
    });
  });

  it("makes taller towers for more hours, without a ceiling", () => {
    const hours = [0, 1, 5, 20, 21, 60, 400];
    const heights = hours.map(towerHeight);
    heights.slice(1).forEach((h, i) => expect(h).toBeGreaterThan(heights[i]));
  });

  it("gives towers only to meeting series", () => {
    const meeting = new Set(sample.series.filter((s) => s.category === "meeting").map((s) => s.id));
    layoutCity(sample).items.filter((i) => i.type === "tower").forEach((t) => expect(meeting.has(t.seriesId)).toBe(true));
  });

  it("places no buildings for an empty month", () => {
    const empty = { ...sample, netlify: null, months: sample.months.map((m) => ({ ...m, meetingHours: 0, focusHours: 0, cancelled: 0, travelDays: 0, series: [] })) };
    expect(layoutCity(empty).items).toEqual([]);
    expect(layoutCity(empty).sites).toEqual([]);
  });
});

describe("houses for everyday plans", () => {
  const layout = layoutCity(everyday);
  const houses = layout.items.filter((i) => i.type === "house");

  it("gives houses only to personal and other series, with hours in that month", () => {
    const allowed = new Set(everyday.series.filter((s) => s.category === "personal" || s.category === "other").map((s) => s.id));
    expect(houses.length).toBeGreaterThan(0);
    houses.forEach((h) => {
      expect(allowed.has(h.seriesId)).toBe(true);
      expect(everyday.months[h.month].series.some((s) => s.id === h.seriesId)).toBe(true);
    });
  });

  it("keeps a lot for houses even in a busy meeting month", () => {
    expect(houses.some((h) => h.month === 0)).toBe(true);
  });

  it("packs at most four houses on one lot", () => {
    const perLot = houses.reduce((m, h) => m.set(h.lot, (m.get(h.lot) || 0) + 1), new Map());
    [...perLot.values()].forEach((n) => expect(n).toBeLessThanOrEqual(4));
  });

  it("shows a house's real hours for that month", () => {
    houses.forEach((house) => {
      const expected = everyday.months[house.month].series.find((s) => s.id === house.seriesId).hours;
      expect(cardFor(everyday, house, 11).big).toBe(`${displayHours(expected)} h`);
      expect(cardFor(everyday, house, 11).title).toBe(everyday.series.find((s) => s.id === house.seriesId).label);
    });
  });

  it("makes houses a little taller with more hours, up to a cap", () => {
    expect(houseHeight(5)).toBeGreaterThan(houseHeight(1));
    expect(houseHeight(500)).toBe(houseHeight(1000));
  });
});

describe("cards and numbers read from the summary (FR-CITY-004/007, INV-3)", () => {
  const layout = layoutCity(sample);

  it("shows a tower's real hours for that month", () => {
    layout.items.filter((i) => i.type === "tower").forEach((tower) => {
      const expected = sample.months[tower.month].series.find((s) => s.id === tower.seriesId).hours;
      expect(cardFor(sample, tower, 11).big).toBe(`${displayHours(expected)} h`);
    });
  });

  it("shows the month's focus, cancelled and travel numbers", () => {
    const pick = (type) => layout.items.find((i) => i.type === type);
    expect(cardFor(sample, pick("park"), 11).big).toBe(`${displayHours(sample.months[pick("park").month].focusHours)} h`);
    expect(cardFor(sample, pick("ruins"), 11).big).toBe(String(sample.months[pick("ruins").month].cancelled));
    expect(cardFor(sample, pick("beach"), 11).big).toBe(`${sample.months[pick("beach").month].travelDays} days`);
  });

  it("shows a site's deploys through the selected month", () => {
    const site = layout.sites[0];
    const months = sample.netlify.sites[site.siteIndex].deploysByMonth;
    expect(cardFor(sample, site, 5).big).toBe(`${months.slice(0, 6).reduce((a, b) => a + b, 0)} deploys`);
  });

  it("matches year totals in December", () => {
    const totals = yearTotals(sample);
    expect(statsThrough(sample, 11)).toEqual({ meetingHours: totals.meetingHours, focusHours: totals.focusHours, cancelled: totals.cancelled, travelDays: totals.travelDays, deploys: totals.deploys });
  });

  it("names the busiest meeting month and its deploys", () => {
    const insight = headlineInsight(sample);
    const hours = sample.months.map((m) => m.meetingHours);
    expect(insight.meetingHours).toBe(Math.max(...hours));
    expect(insight.deploys).toBe(sample.netlify.sites.reduce((a, s) => a + s.deploysByMonth[insight.month], 0));
  });

  it("builds list rows with the same numbers as the months", () => {
    monthRows(sample).forEach((row, month) => {
      expect(row.meetingHours).toBe(sample.months[month].meetingHours);
      expect(row.focusHours).toBe(sample.months[month].focusHours);
    });
  });
});
