import { TOWER, SITE, HOUSE } from "./config.js";

function softLinear(value, limit, perUnit, perLog) {
  if (value <= limit) return value * perUnit;
  return limit * perUnit + Math.log1p(value - limit) * perLog * perUnit;
}

export function towerHeight(hours) {
  return TOWER.base + softLinear(hours, TOWER.linearUntilHours, TOWER.perHour, TOWER.extraPerLogHour);
}

export function siteHeight(deploys) {
  return SITE.base + softLinear(deploys, SITE.linearUntilDeploys, SITE.perDeploy, SITE.extraPerLogDeploy);
}

export function houseHeight(hours) {
  return HOUSE.base + Math.min(HOUSE.maxExtra, hours * HOUSE.perHour);
}
