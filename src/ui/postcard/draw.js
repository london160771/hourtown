import { CARD, PHOTO, PANEL, TILES, TEXT, COLORS } from "./config.js";

function font({ size, weight }) {
  return `${weight} ${size}px ${TEXT.font}`;
}

function roundRect(ctx, x, y, width, height, radius, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
}

function skyOf(image) {
  const [r, g, b] = image.getContext("2d").getImageData(0, 0, 1, 1).data;
  return `rgb(${r}, ${g}, ${b})`;
}

function drawPhoto(ctx, image) {
  const scale = Math.max(CARD.width / image.width, PHOTO.height / image.height);
  ctx.drawImage(image, (CARD.width - image.width * scale) / 2, (PHOTO.height - image.height * scale) / 2 - PHOTO.lift, image.width * scale, image.height * scale);
}

function drawTiles(ctx, tiles) {
  const inner = CARD.width - 2 * (CARD.pad + PANEL.padX);
  const width = (inner - TILES.gap * (tiles.length - 1)) / tiles.length;
  tiles.forEach((tile, k) => {
    const x = CARD.pad + PANEL.padX + k * (width + TILES.gap);
    roundRect(ctx, x, TILES.top, width, TILES.height, TILES.radius, COLORS.tile);
    ctx.textAlign = "center";
    ctx.fillStyle = tile.label === "deploys" ? COLORS.teal : COLORS.ink;
    ctx.font = font(TEXT.value);
    ctx.fillText(tile.value, x + width / 2, TILES.top + TEXT.value.dy, width - TILES.gap);
    ctx.fillStyle = COLORS.mute;
    ctx.font = font(TEXT.label);
    ctx.fillText(tile.label, x + width / 2, TILES.top + TEXT.label.dy, width - TILES.gap);
  });
}

export function drawPostcard(canvas, { image, facts, tag, host }) {
  canvas.width = CARD.width;
  canvas.height = CARD.height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = skyOf(image);
  ctx.fillRect(0, 0, CARD.width, CARD.height);
  drawPhoto(ctx, image);
  roundRect(ctx, CARD.pad, PANEL.top, CARD.width - 2 * CARD.pad, PANEL.height, CARD.radius, COLORS.panel);
  const left = CARD.pad + PANEL.padX;
  const right = CARD.width - CARD.pad - PANEL.padX;
  ctx.textAlign = "left";
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(TEXT.title);
  ctx.fillText(facts.title, left, TEXT.title.y, right - left);
  ctx.fillStyle = COLORS.mute;
  ctx.font = font(TEXT.through);
  ctx.fillText(facts.through, left, TEXT.through.y, right - left);
  drawTiles(ctx, facts.tiles);
  ctx.textAlign = "left";
  ctx.font = font(TEXT.footer);
  ctx.fillStyle = facts.source === "sample" ? COLORS.ink : COLORS.mute;
  ctx.fillText(tag, left, TEXT.footer.y);
  ctx.textAlign = "right";
  ctx.fillStyle = COLORS.teal;
  ctx.fillText(host, right, TEXT.footer.y);
}
