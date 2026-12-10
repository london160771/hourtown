import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const ICONS = [
  { file: "public/apple-touch-icon.png", size: 180 },
  { file: "public/favicon-32.png", size: 32 },
  { file: "shots/logo-preview.png", size: 256 },
];

const svg = await readFile("public/logo.svg", "utf8");
const browser = await chromium.launch();
try {
  for (const icon of ICONS) {
    const page = await browser.newPage({ viewport: { width: icon.size, height: icon.size } });
    await page.setContent(`<body style="margin:0">${svg.replace("<svg ", `<svg width="${icon.size}" height="${icon.size}" `)}</body>`);
    await page.screenshot({ path: icon.file, omitBackground: true });
    await page.close();
  }
} finally {
  await browser.close();
}
