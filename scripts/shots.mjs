import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const PORT = 4179;
const BASE = `http://localhost:${PORT}`;
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 390, height: 844 },
];
const PAGES = [{ name: "landing", path: "/" }];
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
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      for (const target of PAGES) {
        await page.goto(BASE + target.path, { waitUntil: "networkidle" });
        const file = `shots/${target.name}-${viewport.width}x${viewport.height}.png`;
        await page.screenshot({ path: file });
        console.log(`saved ${file}`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { stdio: "ignore" });
try {
  await waitForServer();
  await capture();
} finally {
  server.kill();
}
