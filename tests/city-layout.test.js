import { describe, it, expect } from "vitest";
import sample from "../src/data/sample-city.json";
import { layoutCity } from "../src/core/city/layout.js";
import { cardFor } from "../src/core/city/cards.js";
import { towerHeight } from "../src/core/city/heights.js";
import { statsThrough, headlineInsight, monthRows } from "../src/core/summary/selectors.js";
import { yearTotals } from "../src/core/summary/totals.js";
import { displayHours } from "../src/core/format.js";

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

  it("never puts more than nine things in a district", () => {
    const layout = layoutCity(sample);
    for (let month = 0; month < 12; month += 1) {
      expect(layout.items.filter((i) => i.month === month).length).toBeLessThanOrEqual(9);
    }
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
