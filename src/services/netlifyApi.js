import { HourtownError } from "../core/errors.js";
import { MAX_DEPLOY_PAGES, MAX_SITE_PAGES, MAX_SITES_CHECKED, NETLIFY_API, PER_PAGE } from "../core/netlify/config.js";
import { buildDistrict, siteActiveSince } from "../core/netlify/district.js";
import { instantFromWallClock, viewerTimeZone } from "../core/time/zone.js";

async function getJson(token, path) {
  let response;
  try {
    response = await fetch(`${NETLIFY_API}${path}`, { headers: { authorization: `Bearer ${token}` } });
  } catch {
    throw new HourtownError("netlify_auth_failed", { reason: "network" });
  }
  if (!response.ok) throw new HourtownError("netlify_auth_failed", { status: response.status });
  return response.json();
}

async function listSites(token) {
  const sites = [];
  for (let page = 1; page <= MAX_SITE_PAGES; page += 1) {
    const batch = await getJson(token, `/sites?filter=all&per_page=${PER_PAGE}&page=${page}`);
    sites.push(...batch);
    if (batch.length < PER_PAGE) break;
  }
  return sites;
}

function olderThan(deploy, yearStart) {
  return new Date(deploy.created_at).getTime() < yearStart.getTime();
}

async function listDeploysSince(token, siteId, yearStart) {
  const deploys = [];
  for (let page = 1; page <= MAX_DEPLOY_PAGES; page += 1) {
    const batch = await getJson(token, `/sites/${encodeURIComponent(siteId)}/deploys?per_page=${PER_PAGE}&page=${page}`);
    deploys.push(...batch);
    if (batch.length < PER_PAGE || batch.some((d) => olderThan(d, yearStart))) break;
  }
  return deploys;
}

export async function loadDistrict(token, year, timeZone = viewerTimeZone()) {
  const yearStart = instantFromWallClock({ year, month: 0, day: 1, hour: 0, minute: 0, second: 0 }, timeZone);
  const sites = (await listSites(token)).filter((site) => siteActiveSince(site, yearStart)).slice(0, MAX_SITES_CHECKED);
  const sitesWithDeploys = [];
  for (const site of sites) {
    sitesWithDeploys.push({ site, deploys: await listDeploysSince(token, site.id, yearStart) });
  }
  return buildDistrict(sitesWithDeploys, year, timeZone);
}
