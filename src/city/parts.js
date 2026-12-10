import { PALETTE } from "./look.js";
import { PARK } from "../core/city/config.js";
import { TOWER } from "../core/city/config.js";
import { GROUND_Y } from "./sceneConfig.js";

const PARK_GROUND = { size: 3, height: 0.12 };
const RUINS_GROUND = { size: 3, height: 0.1 };
const CROWN_LIFT = 0.4;

function part(group, x, y, z, sx, sy, sz, color, rotation = [0, 0, 0]) {
  return { group, position: [x, y, z], scale: [sx, sy, sz], rotation, color };
}

function parkParts(gi, item) {
  const ground = [part(gi, 0, 0, 0, PARK_GROUND.size, PARK_GROUND.height, PARK_GROUND.size, PALETTE.park)];
  const trunks = item.trees.map((t) => part(gi, t.x, PARK_GROUND.height, t.z, 0.16, PARK.trunkHeight * t.scale, 0.16, PALETTE.trunk));
  const crowns = item.trees.map((t) =>
    part(gi, t.x, PARK_GROUND.height + PARK.trunkHeight * t.scale + CROWN_LIFT * t.scale, t.z, t.scale, t.scale, t.scale, PALETTE.trees[t.shade % PALETTE.trees.length], [0, t.rotation, 0]),
  );
  return { boxes: [...ground, ...trunks], crowns };
}

function ruinParts(gi, item) {
  const ground = part(gi, 0, 0, 0, RUINS_GROUND.size, RUINS_GROUND.height, RUINS_GROUND.size, PALETTE.ruinsGround);
  const pieces = item.pieces.map((p) => part(gi, p.x, RUINS_GROUND.height, p.z, p.sx, p.sy, p.sz, PALETTE.ruins[p.shade % PALETTE.ruins.length], [p.rx, p.ry, p.rz]));
  return [ground, ...pieces];
}

function beachParts(gi) {
  return {
    boxes: [
      part(gi, 0, 0, 0, 3, 0.12, 3, PALETTE.sand),
      part(gi, 0.3, 0.12, 0, 0.08, 1.3, 0.08, PALETTE.pole),
      part(gi, -0.7, 0.12, 0.6, 1, 0.05, 0.5, PALETTE.pool),
    ],
    umbrella: part(gi, 0.3, 1.55, 0, 1, 1, 1, PALETTE.umbrella),
  };
}

export function buildParts(layout) {
  const groups = [];
  const towers = [];
  const boxes = [];
  const crowns = [];
  const umbrellas = [];
  layout.items.forEach((item) => {
    const gi = groups.length;
    groups.push({ item, x: item.x, z: item.z, month: item.month, kind: item.type === "tower" ? "y" : "all", height: item.height || 1 });
    if (item.type === "tower") towers.push(part(gi, 0, 0, 0, TOWER.width, 1, TOWER.width, PALETTE.towers[item.colorIndex % PALETTE.towers.length]));
    if (item.type === "park") {
      const p = parkParts(gi, item);
      boxes.push(...p.boxes);
      crowns.push(...p.crowns);
    }
    if (item.type === "ruins") boxes.push(...ruinParts(gi, item));
    if (item.type === "beach") {
      const b = beachParts(gi);
      boxes.push(...b.boxes);
      umbrellas.push(b.umbrella);
    }
  });
  return { groups, towers, boxes, crowns, umbrellas, groundY: GROUND_Y };
}

export function buildSiteParts(layout) {
  const groups = layout.sites.map((site) => ({ item: site, x: site.x, z: site.z, month: -1, kind: "y", heightByMonth: site.heightByMonth }));
  const towers = layout.sites.map((site, gi) => part(gi, 0, 0, 0, 3.2, 1, 3.2, PALETTE.sites[site.colorIndex % PALETTE.sites.length]));
  return { groups, towers };
}
