import { GRID, TOWER, PARK, RUINS, SITE, HOUSE } from "./config.js";
import { towerHeight, siteHeight, houseHeight } from "./heights.js";
import { summarySeed } from "./hash.js";
import { seededRandom } from "../sample/random.js";
import { MONTH_COUNT } from "../config.js";
import { cumulativeSiteDeploys } from "../summary/selectors.js";

const pitch = GRID.districtSize + GRID.road;
const cell = GRID.districtSize / GRID.slotsPerSide;

export const CITY_SIZE = {
  pitch,
  netlifyX: GRID.columns * pitch,
  width: GRID.columns * pitch + GRID.districtSize,
  depth: GRID.rows * pitch - GRID.road,
};

function districtOrigin(month) {
  return { x: (month % GRID.columns) * pitch, z: Math.floor(month / GRID.columns) * pitch };
}

function shuffledSlots(origin, rnd) {
  const slots = [];
  for (let r = 0; r < GRID.slotsPerSide; r += 1) {
    for (let c = 0; c < GRID.slotsPerSide; c += 1) slots.push({ x: origin.x + cell * (c + 0.5), z: origin.z + cell * (r + 0.5) });
  }
  for (let k = slots.length - 1; k > 0; k -= 1) {
    const j = Math.floor(rnd() * (k + 1));
    [slots[k], slots[j]] = [slots[j], slots[k]];
  }
  return slots;
}

function scatter(rnd, spread) {
  return (rnd() - 0.5) * spread;
}

function parkTrees(rnd) {
  const count = PARK.minTrees + Math.floor(rnd() * PARK.treeSpread);
  return Array.from({ length: count }, (_, k) => ({ x: scatter(rnd, PARK.spread), z: scatter(rnd, PARK.spread), scale: PARK.scaleMin + rnd() * PARK.scaleSpread, rotation: rnd() * Math.PI, shade: k }));
}

function ruinPieces(count, rnd) {
  const pieces = Math.min(RUINS.maxPieces, count + RUINS.extraPieces);
  return Array.from({ length: pieces }, (_, k) => ({
    x: scatter(rnd, RUINS.spread),
    z: scatter(rnd, RUINS.spread),
    sx: 0.4 + rnd() * 0.6,
    sy: 0.3 + rnd() * 0.7,
    sz: 0.4 + rnd() * 0.5,
    rx: rnd() * 0.4,
    ry: rnd() * Math.PI,
    rz: rnd() * 0.4,
    shade: k,
  }));
}

const LOT_CORNERS = [
  [-1, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
];

function houseItems(series, month, slots, seriesIndex) {
  const lots = slots.slice(0, Math.ceil(series.length / HOUSE.perLot));
  return series.slice(0, lots.length * HOUSE.perLot).map((s, k) => {
    const lot = lots[Math.floor(k / HOUSE.perLot)];
    const [cx, cz] = LOT_CORNERS[k % HOUSE.perLot];
    return { type: "house", month, seriesId: s.id, colorIndex: seriesIndex.get(s.id), height: houseHeight(s.hours), lot: `${month}:${lot.x}:${lot.z}`, x: lot.x + cx * HOUSE.offset, z: lot.z + cz * HOUSE.offset };
  });
}

function seriesOf(summary, data, categories) {
  const ids = new Set(summary.series.filter((s) => categories.includes(s.category)).map((s) => s.id));
  return data.series.filter((s) => ids.has(s.id) && s.hours > TOWER.minHours).sort((a, b) => b.hours - a.hours || a.id.localeCompare(b.id));
}

function monthItems(summary, month, rnd, seriesIndex) {
  const data = summary.months[month];
  const slots = shuffledSlots(districtOrigin(month), rnd);
  const houses = seriesOf(summary, data, HOUSE.categories);
  const reserved = [data.travelDays > 0, data.cancelled > 0, data.focusHours > 0, houses.length > 0].filter(Boolean).length;
  const towers = seriesOf(summary, data, ["meeting"])
    .slice(0, slots.length - reserved)
    .map((s) => ({ type: "tower", month, seriesId: s.id, colorIndex: seriesIndex.get(s.id), height: towerHeight(s.hours), ...slots.shift() }));
  const items = [...towers];
  if (data.travelDays > 0) items.push({ type: "beach", month, ...slots.shift() });
  if (data.cancelled > 0) items.push({ type: "ruins", month, pieces: ruinPieces(data.cancelled, rnd), ...slots.shift() });
  if (data.focusHours > 0) {
    const free = slots.length - (houses.length > 0 ? 1 : 0);
    const parks = Math.min(free, Math.max(1, Math.round(data.focusHours / PARK.focusHoursPerPark)));
    for (let p = 0; p < parks; p += 1) items.push({ type: "park", month, trees: parkTrees(rnd), ...slots.shift() });
  }
  return [...items, ...houseItems(houses, month, slots, seriesIndex)];
}

function netlifySites(summary) {
  if (!summary.netlify) return [];
  const ranked = summary.netlify.sites
    .map((site, index) => ({ index, name: site.name, total: site.deploysByMonth.reduce((a, b) => a + b, 0) }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
    .slice(0, SITE.maxSites);
  return ranked.map((site, k) => ({
    type: "site",
    siteIndex: site.index,
    colorIndex: k,
    x: CITY_SIZE.netlifyX + GRID.districtSize / 2,
    z: (CITY_SIZE.depth * (k + 0.5)) / ranked.length,
    heightByMonth: cumulativeSiteDeploys(summary, site.index).map(siteHeight),
  }));
}

export function layoutCity(summary) {
  const rnd = seededRandom(summarySeed(summary));
  const seriesIndex = new Map(summary.series.map((s, i) => [s.id, i]));
  const districts = Array.from({ length: MONTH_COUNT }, (_, month) => ({ month, ...districtOrigin(month) }));
  const items = districts.flatMap(({ month }) => monthItems(summary, month, rnd, seriesIndex));
  return { size: CITY_SIZE, districts, items, sites: netlifySites(summary) };
}
