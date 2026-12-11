export const SKY = ["#cddbe6", "#d2e0ea", "#c5dfe9", "#b9d9ea", "#afd3ea", "#a7cfe8", "#accfe4", "#bad4e2", "#ead2ae", "#e6b897", "#8a78aa", "#141a33"];
export const SUN_COLOR = ["#fff1dc", "#fff4e2", "#fffaf0", "#ffffff", "#ffffff", "#ffffff", "#fffdf5", "#fff6e6", "#ffe2b8", "#ffc48f", "#f3a6a0", "#9fb4ff"];
export const SUN_INTENSITY = [0.75, 0.8, 0.85, 0.9, 0.92, 0.95, 0.95, 0.9, 0.85, 0.8, 0.6, 0.32];
export const SUN_ELEVATION_DEG = [24, 30, 38, 46, 54, 60, 58, 50, 40, 30, 18, 34];
export const NIGHT = [0.15, 0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.5, 1];

export const SUN_AZIMUTH = { base: -0.9, perMonth: 0.08 };
export const SUN_DISTANCE = 80;
export const HEMI = { sky: "#ffffff", ground: "#9c8f78", night: "#6f80c0", base: 0.5, nightDrop: 0.25 };
export const WATER = { deep: "#2f7fb0", mix: 0.5 };
export const WINDOW_GLOW = { lit: 1.15, tealBase: 0.12, tealNight: 1.1 };
export const SNOW = { startMonth: 10.2, fadeRate: 1.3, count: 900, fallSpeed: 2.2, size: 0.16 };
export const LOOK_EASE = 2.5;

export const PALETTE = {
  grass: "#a9d68e",
  park: "#8fd07c",
  trunk: "#8a6a4a",
  trees: ["#4fae6a", "#62c27a", "#3f9e63"],
  ruins: ["#a8a29a", "#bdb6ac"],
  ruinsGround: "#d9cfbf",
  sand: "#f4e0a6",
  umbrella: "#ef6461",
  pole: "#7a6a5a",
  pool: "#5aa9e6",
  islandRock: "#b88d68",
  islandTop: "#ddd3bd",
  water: "#7fb8d8",
  districtGround: "#123f3b",
  districtEmissive: "#0b6b62",
  districtEdge: "#2ee6d6",
  windowDay: "#c6d0e4",
  windowNight: "#ffd27a",
  worker: "#fde68a",
  workerGlow: "#fbbf24",
  marker: "#ff5a5f",
  label: "#1b2036",
  cars: ["#ef6461", "#3d7dd8", "#f2b134", "#ffffff", "#4fae6a"],
  towers: ["#f4a259", "#8cb8e8", "#e88ca5", "#b3a1ea", "#f2cf63", "#78cdb0"],
  sites: ["#2ec4b6", "#5fe0d2", "#23aecb", "#47b7f0"],
  houseWalls: ["#f6e7cf", "#f3d9c4", "#e9eef2", "#f7e3a8", "#e4efe0"],
  houseRoofs: ["#d9654b", "#b9573f", "#5b6f8f", "#8a5a44", "#c77d4a"],
  rooftop: "#6b7186",
  sitePodium: "#1d5b55",
  antenna: "#d7f7f3",
  sidewalk: "#d9d4c7",
  roadMark: "#f3efe2",
};

const LAST_MONTH = 11;

export function skyForMonth(month) {
  const index = Math.max(0, Math.min(LAST_MONTH, Math.round(month)));
  return SKY[index];
}
