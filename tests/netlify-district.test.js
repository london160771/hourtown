import { describe, it, expect, afterEach, vi } from "vitest";
import { buildDistrict, deploysByMonth, isProductionDeploy, siteActiveSince } from "../src/core/netlify/district.js";
import { loadDistrict } from "../src/services/netlifyApi.js";
import { authorizeUrl, readCallback } from "../src/services/netlifyAuth.js";
import { isValidSummary } from "../src/core/summary/validate.js";
import { yearTotals } from "../src/core/summary/totals.js";
import sites from "./fixtures/netlify/sites.json";
import deploysA from "./fixtures/netlify/deploys-site-a.json";
import deploysB from "./fixtures/netlify/deploys-site-b.json";
import sample from "../src/data/sample-city.json";

const UTC = "UTC";

function fakeNetlify() {
  const calls = [];
  const pages = { "/sites": sites, "/sites/site-a/deploys": deploysA, "/sites/site-b/deploys": deploysB };
  vi.stubGlobal("fetch", async (url, init) => {
    const { pathname, searchParams } = new URL(url);
    calls.push({ path: pathname, auth: init.headers.authorization });
    const body = searchParams.get("page") === "1" ? pages[pathname.replace("/api/v1", "")] ?? [] : [];
    return new Response(JSON.stringify(body), { status: 200 });
  });
  return calls;
}

describe("Netlify district (PRD FR-NET-001, FR-NET-002)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("counts only ready production deploys in the chosen year", () => {
    expect(deploysA.filter(isProductionDeploy).map((d) => d.id)).toEqual(["a1", "a4", "a6"]);
    const counts = deploysByMonth(deploysA, 2026, UTC);
    expect(counts[0]).toBe(1);
    expect(counts[10]).toBe(1);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(2);
  });

  it("places deploys in the viewer's own month", () => {
    expect(deploysByMonth(deploysA, 2026, "America/Los_Angeles")[0]).toBe(0);
    expect(deploysByMonth(deploysA, 2025, "America/Los_Angeles")[11]).toBe(2);
  });

  it("ranks sites by deploys and drops sites with none", () => {
    const district = buildDistrict(
      [
        { site: sites[0], deploys: deploysA },
        { site: sites[1], deploys: deploysB },
        { site: sites[2], deploys: [] },
      ],
      2026,
      UTC,
    );
    expect(district.sites.map((s) => s.name)).toEqual(["garden-notes", "recipe-box"]);
    expect(district.sites[1].deploysByMonth[2]).toBe(2);
  });

  it("only checks sites active since the year began", () => {
    const start = new Date("2026-01-01T00:00:00Z");
    expect(sites.map((s) => siteActiveSince(s, start))).toEqual([true, true, false]);
  });

  it("loads the district from the API with the token, and it fits the summary", async () => {
    const calls = fakeNetlify();
    const district = await loadDistrict("tok", 2026, UTC);
    expect(calls.every((c) => c.auth === "Bearer tok")).toBe(true);
    expect(calls.some((c) => c.path.includes("site-c"))).toBe(false);
    const summary = { ...sample, sample: false, netlify: district };
    expect(isValidSummary(summary)).toBe(true);
    expect(yearTotals(summary).deploys).toBe(4);
  });

  it("turns API failures into netlify_auth_failed", async () => {
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 401 }));
    await expect(loadDistrict("bad", 2026, UTC)).rejects.toMatchObject({ code: "netlify_auth_failed" });
  });

  it("builds a read-only implicit-flow sign-in link and reads the callback", () => {
    const url = new URL(authorizeUrl("client", "st", "https://example.test"));
    expect(url.origin + url.pathname).toBe("https://app.netlify.com/authorize");
    expect(url.searchParams.get("response_type")).toBe("token");
    expect(url.searchParams.get("redirect_uri")).toBe("https://example.test/oauth/callback");
    expect(readCallback("#access_token=abc&token_type=Bearer&state=st")).toEqual({ token: "abc", state: "st", error: null });
  });
});
