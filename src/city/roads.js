import { ROAD_MARK } from "./sceneConfig.js";

function dashesAlong(from, to) {
  const step = ROAD_MARK.dash + ROAD_MARK.gap;
  const count = Math.floor((to - from) / step);
  const start = from + (to - from - count * step + ROAD_MARK.gap) / 2;
  return Array.from({ length: count }, (_, k) => start + k * step + ROAD_MARK.dash / 2);
}

export function roadDashes(size, grid) {
  const road = size.pitch - grid.districtSize;
  const dashes = [];
  for (let c = 1; c <= grid.columns; c += 1) {
    const x = c * size.pitch - road / 2;
    dashesAlong(0, size.depth).forEach((z) => dashes.push({ x, z, along: "z" }));
  }
  for (let r = 1; r < grid.rows; r += 1) {
    const z = r * size.pitch - road / 2;
    dashesAlong(0, size.netlifyX - road).forEach((x) => dashes.push({ x, z, along: "x" }));
  }
  return dashes;
}
