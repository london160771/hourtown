import { MONTH_COUNT } from "../config.js";
import { yearMonthOf } from "../time/zone.js";
import { MAX_DISTRICT_SITES, MAX_SITE_NAME_CHARS } from "./config.js";

export function isProductionDeploy(deploy) {
  return deploy?.context === "production" && deploy?.state === "ready";
}

function deployInstant(deploy) {
  const instant = new Date(deploy.published_at || deploy.created_at);
  return Number.isNaN(instant.getTime()) ? null : instant;
}

export function deploysByMonth(deploys, year, timeZone) {
  const counts = new Array(MONTH_COUNT).fill(0);
  deploys.filter(isProductionDeploy).forEach((deploy) => {
    const instant = deployInstant(deploy);
    if (!instant) return;
    const when = yearMonthOf(instant, timeZone);
    if (when.year === year) counts[when.month] += 1;
  });
  return counts;
}

export function siteActiveSince(site, yearStart) {
  const updated = new Date(site?.published_deploy?.published_at || site?.updated_at || 0);
  return updated.getTime() >= yearStart.getTime();
}

export function buildDistrict(sitesWithDeploys, year, timeZone) {
  const sites = sitesWithDeploys
    .map(({ site, deploys }) => ({ name: String(site.name || "site").slice(0, MAX_SITE_NAME_CHARS), deploysByMonth: deploysByMonth(deploys, year, timeZone) }))
    .map((site) => ({ ...site, total: site.deploysByMonth.reduce((a, b) => a + b, 0) }))
    .filter((site) => site.total > 0)
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
    .slice(0, MAX_DISTRICT_SITES)
    .map(({ name, deploysByMonth: counts }) => ({ name, deploysByMonth: counts }));
  return { sites };
}

export function withDistrict(summary, district) {
  return { ...summary, netlify: district };
}
