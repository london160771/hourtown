import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { fakeCitiesApi, fakeNetlifyApi, SHOT_SLUG, SHOT_SLUG_B } from "./shots-api.mjs";

const PORT = 4179;
const BASE = `http://localhost:${PORT}`;
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 390, height: 844 },
];
const BUILD_WAIT_MS = 15000;
const SETTLE_MS = 2500;
const TAP_GRID = 12;
const SHOTS = [
  { name: "landing", path: "/", wait: SETTLE_MS },
  { name: "sample-dec-built", path: "/sample", wait: BUILD_WAIT_MS },
  { name: "sample-jan", path: "/sample", reduced: true, wait: SETTLE_MS, act: (page) => page.focus("input[type=range]").then(() => page.keyboard.press("Home")) },
  { name: "card-open", path: "/sample", reduced: true, wait: SETTLE_MS, act: tapUntilCard },
  { name: "list-view", path: "/sample", reduced: true, wait: SETTLE_MS, act: (page) => page.getByRole("button", { name: "List" }).click() },
  { name: "no-webgl", path: "/sample?nogl", wait: SETTLE_MS },
  { name: "upload", path: "/", wait: SETTLE_MS, act: (page) => page.getByRole("button", { name: "Build my city" }).click() },
  { name: "uploaded-fixture", path: "/", reduced: true, wait: SETTLE_MS, act: (page) => uploadFile(page, "tests/fixtures/recurring.ics") },
  { name: "uploaded-light", path: "/", reduced: true, wait: SETTLE_MS, act: (page) => uploadFile(page, "tests/fixtures/light.ics") },
  { name: "upload-years", path: "/", wait: SETTLE_MS, act: (page) => uploadFile(page, "tests/fixtures/years.ics") },
  { name: "upload-not-calendar", path: "/", wait: SETTLE_MS, act: (page) => uploadFile(page, "package.json") },
  { name: "share-done", path: "/", reduced: true, fakeApi: true, wait: SETTLE_MS, act: shareUpload },
  { name: "shared-city", path: `/c/${SHOT_SLUG}`, reduced: true, fakeApi: true, wait: SETTLE_MS },
  { name: "privacy", path: "/privacy", wait: SETTLE_MS },
  { name: "tour", path: "/sample", wait: SETTLE_MS, act: startTour },
  { name: "tour-finale", path: "/sample", reduced: true, wait: SETTLE_MS, act: tourToFinale },
  { name: "postcard", path: "/sample", reduced: true, wait: SETTLE_MS, act: savePostcard },
  { name: "compare", path: `/compare/${SHOT_SLUG}/${SHOT_SLUG_B}`, reduced: true, fakeApi: true, wait: SETTLE_MS },
  { name: "compare-form", path: `/c/${SHOT_SLUG}`, reduced: true, fakeApi: true, wait: SETTLE_MS, act: openCompareForm },
  { name: "netlify-connected", path: "/", reduced: true, fakeApi: true, wait: SETTLE_MS, act: connectWithToken },
];

const TOUR_MONTHS_SHOWN = 3;
const TOUR_STEP_MS = 2600;
const TOUR_FINALE_STEPS = 12;

async function startTour(page) {
  await page.getByRole("button", { name: "Tour the year" }).click();
  await page.waitForTimeout(TOUR_STEP_MS * TOUR_MONTHS_SHOWN);
}

async function tourToFinale(page) {
  await page.getByRole("button", { name: "Tour the year" }).click();
  await page.waitForTimeout(TOUR_STEP_MS * TOUR_FINALE_STEPS);
}

async function savePostcard(page, viewport) {
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Postcard PNG" }).click();
  await (await download).saveAs(`shots/postcard-file-${viewport.width}x${viewport.height}.png`);
}

async function openCompareForm(page) {
  await page.getByRole("button", { name: "Compare with another city" }).click();
  await page.getByLabel("Paste a shared city link").fill("not a link");
  await page.getByRole("button", { name: "Compare", exact: true }).click();
}

async function connectWithToken(page) {
  await uploadFile(page, "tests/fixtures/recurring.ics");
  await page.getByRole("button", { name: "Or paste a personal access token" }).click();
  await page.getByLabel("Netlify personal access token").fill("shot-token");
  await page.getByRole("button", { name: "Use token" }).click();
}

async function shareUpload(page) {
  await uploadFile(page, "tests/fixtures/recurring.ics");
  await page.getByRole("button", { name: "Share my city" }).click();
}

async function uploadFile(page, file) {
  await page.getByRole("button", { name: "Build my city" }).click();
  await page.setInputFiles("input[type=file]", file);
}

async function tapUntilCard(page, viewport) {
  for (let row = 2; row < TAP_GRID - 1; row += 1) {
    for (let col = 1; col < TAP_GRID - 1; col += 1) {
      const x = (viewport.width * col) / TAP_GRID;
      const y = (viewport.height * row) / TAP_GRID;
      const onCanvas = await page.evaluate(([px, py]) => globalThis.document.elementFromPoint(px, py)?.tagName === "CANVAS", [x, y]);
      if (!onCanvas) continue;
      await page.mouse.click(x, y);
      await page.waitForTimeout(150);
      if (await page.locator(".card.show").count()) return;
    }
  }
  throw new Error("No building found to tap");
}
const ONLY = process.env.SHOTS_ONLY?.split(",");
const SERVER_WAIT_MS = 15000;
const POLL_MS = 250;
const GL_ARGS = ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"];

async function waitForServer() {
  const deadline = Date.now() + SERVER_WAIT_MS;
  while (Date.now() < deadline) {
    const reachable = await fetch(BASE).then(() => true, () => false);
    if (reachable) return;
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
  throw new Error(`Preview server did not start on ${BASE}`);
}

async function capture() {
  await mkdir("shots", { recursive: true });
  const browser = await chromium.launch({ args: GL_ARGS });
  try {
    for (const viewport of VIEWPORTS) {
      for (const shot of SHOTS.filter((s) => !ONLY || ONLY.includes(s.name))) {
        const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
        page.on("pageerror", (error) => console.error(`page error on ${shot.name}: ${error.message}`));
        if (shot.reduced) await page.emulateMedia({ reducedMotion: "reduce" });
        if (shot.fakeApi) await fakeCitiesApi(page);
        if (shot.fakeApi) await fakeNetlifyApi(page);
        await page.goto(BASE + shot.path, { waitUntil: "networkidle" });
        await page.waitForTimeout(shot.wait);
        if (shot.act) {
          await shot.act(page, viewport);
          await page.waitForTimeout(SETTLE_MS);
        }
        const file = `shots/${shot.name}-${viewport.width}x${viewport.height}.png`;
        await page.screenshot({ path: file });
        console.log(`saved ${file}`);
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(PORT), "--strictPort"], { stdio: "ignore" });
try {
  await waitForServer();
  await capture();
} finally {
  server.kill();
}
