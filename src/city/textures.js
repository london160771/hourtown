import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import { PALETTE } from "./look.js";

const WINDOW_TEXTURE = { size: 64, inset: 9, gap: 30, top: 8, width: 16, height: 20, perSide: 2 };
const LABEL_TEXTURE = { width: 512, height: 128, radius: 50, pad: 14, font: "900 64px Nunito, system-ui, sans-serif", background: "rgba(255,255,255,.92)" };

function canvas(width, height) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  return element;
}

export function windowTexture(emissive) {
  const t = WINDOW_TEXTURE;
  const element = canvas(t.size, t.size);
  const g = element.getContext("2d");
  g.fillStyle = emissive ? "#000" : "#fff";
  g.fillRect(0, 0, t.size, t.size);
  g.fillStyle = emissive ? PALETTE.windowNight : PALETTE.windowDay;
  for (let y = 0; y < t.perSide; y += 1) {
    for (let x = 0; x < t.perSide; x += 1) g.fillRect(t.inset + x * t.gap, t.top + y * t.gap, t.width, t.height);
  }
  const texture = new CanvasTexture(element);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  return texture;
}

export function labelTexture(text) {
  const t = LABEL_TEXTURE;
  const element = canvas(t.width, t.height);
  const g = element.getContext("2d");
  const right = t.width - t.pad;
  const bottom = t.height - t.pad;
  g.fillStyle = t.background;
  g.beginPath();
  g.roundRect(t.pad, t.pad, right - t.pad, bottom - t.pad, t.radius);
  g.fill();
  g.fillStyle = PALETTE.label;
  g.font = t.font;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, t.width / 2, t.height / 2 + 2);
  const texture = new CanvasTexture(element);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export const LABEL_ASPECT = LABEL_TEXTURE.width / LABEL_TEXTURE.height;
