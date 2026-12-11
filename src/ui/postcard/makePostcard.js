import { drawPostcard } from "./draw.js";
import { FILE_TYPE, CARD, PHOTO } from "./config.js";
import { postcardFacts } from "../../core/postcard/facts.js";
import { HourtownError } from "../../core/errors.js";
import { POSTCARD_TEXT } from "../../copy.js";

function toBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new HourtownError("postcard_failed", { reason: "empty_image" }))), FILE_TYPE);
  });
}

function save(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url));
}

export async function makePostcard({ snapshot, summary, month }) {
  await document.fonts.ready;
  const facts = postcardFacts(summary, month);
  const canvas = document.createElement("canvas");
  try {
    drawPostcard(canvas, { image: snapshot({ width: CARD.width, height: PHOTO.height, zoom: PHOTO.zoom }), facts, tag: POSTCARD_TEXT.sourceTag[facts.source], host: window.location.host });
  } catch (cause) {
    throw new HourtownError("postcard_failed", { reason: String(cause) });
  }
  save(await toBlob(canvas), `hourtown-${summary.year}.png`);
}
