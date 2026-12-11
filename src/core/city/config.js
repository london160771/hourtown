export const GRID = {
  districtSize: 10,
  road: 2.4,
  columns: 4,
  rows: 3,
  slotsPerSide: 3,
};
export const TOWER = {
  width: 2.1,
  base: 2,
  perHour: 0.55,
  linearUntilHours: 20,
  extraPerLogHour: 3,
  minHours: 0,
};
export const PARK = { focusHoursPerPark: 22, minTrees: 3, treeSpread: 3, spread: 2.1, trunkHeight: 0.45, scaleMin: 0.65, scaleSpread: 0.5 };
export const RUINS = { extraPieces: 2, maxPieces: 10, spread: 2 };
export const SITE = { maxSites: 6, width: 3.6, base: 3, perDeploy: 0.25, linearUntilDeploys: 40, extraPerLogDeploy: 2 };
export const WORKERS = { max: 24 };
export const LABEL = { monthWidth: 4.4, districtWidth: 6.4, offset: 1.2 };
export const HOUSE = { categories: ["personal", "other"], perLot: 4, offset: 0.78, width: 1.25, base: 0.9, perHour: 0.04, maxExtra: 0.9 };
