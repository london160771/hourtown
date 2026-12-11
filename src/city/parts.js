import { PALETTE } from "./look.js";
import { PARK, TOWER, SITE, HOUSE } from "../core/city/config.js";
import { GROUND_Y } from "./sceneConfig.js";

const PARK_GROUND = { size: 3, height: 0.12 };
const RUINS_GROUND = { size: 3, height: 0.1 };
const CROWN_LIFT = 0.4;
const ROOF = { overhang: 1.18, height: 0.75 };
const TOWER_CAP = { inset: 0.55, height: 0.35 };
const SITE_CROWN = { inset: 0.8, height: 0.5 };
const ANTENNA = { width: 0.12, height: 1.6 };

function part(group, x, y, z, sx, sy, sz, color, rotation = [0, 0, 0]) {
  return { group, position: [x, y, z], scale: [sx, sy, sz], rotation, color };
}

function onTop(piece) {
  return { ...piece, onTop: true };
}

function houseParts(gi, item) {
  const wall = PALETTE.houseWalls[item.colorIndex % PALETTE.houseWalls.length];
  const roof = PALETTE.houseRoofs[item.colorIndex % PALETTE.houseRoofs.length];
  const roofWidth = HOUSE.width * ROOF.overhang;
  return {
    body: part(gi, 0, 0, 0, HOUSE.width, item.height, HOUSE.width, wall),
    roof: part(gi, 0, item.height, 0, roofWidth, ROOF.height, roofWidth, roof),
  };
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
  const roofs = [];
  const caps = [];
  layout.items.forEach((item) => {
    const gi = groups.length;
    const top = item.type === "house" ? GROUND_Y + item.height + ROOF.height : undefined;
    groups.push({ item, x: item.x, z: item.z, month: item.month, kind: item.type === "tower" ? "y" : "all", height: item.height || 1, top });
    if (item.type === "tower") {
      towers.push(part(gi, 0, 0, 0, TOWER.width, 1, TOWER.width, PALETTE.towers[item.colorIndex % PALETTE.towers.length]));
      caps.push(onTop(part(gi, 0, 0, 0, TOWER.width * TOWER_CAP.inset, TOWER_CAP.height, TOWER.width * TOWER_CAP.inset, PALETTE.rooftop)));
    }
    if (item.type === "house") {
      const h = houseParts(gi, item);
      towers.push(h.body);
      roofs.push(h.roof);
    }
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
  return { groups, towers, boxes: [...boxes, ...caps], crowns, umbrellas, roofs, groundY: GROUND_Y };
}

export function buildSiteParts(layout) {
  const groups = layout.sites.map((site) => ({ item: site, x: site.x, z: site.z, month: -1, kind: "y", heightByMonth: site.heightByMonth }));
  const color = (site) => PALETTE.sites[site.colorIndex % PALETTE.sites.length];
  const towers = layout.sites.map((site, gi) => part(gi, 0, 0, 0, SITE.width, 1, SITE.width, color(site)));
  const crowns = layout.sites.map((site, gi) => onTop(part(gi, 0, 0, 0, SITE.width * SITE_CROWN.inset, SITE_CROWN.height, SITE.width * SITE_CROWN.inset, color(site))));
  const antennas = layout.sites.map((_, gi) => onTop(part(gi, 0, SITE_CROWN.height, 0, ANTENNA.width, ANTENNA.height, ANTENNA.width, PALETTE.antenna)));
  return { groups, towers, crowns, antennas };
}
