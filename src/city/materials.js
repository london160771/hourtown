import { BoxGeometry, ConeGeometry, IcosahedronGeometry, MeshStandardMaterial, SphereGeometry, Color } from "three";
import { windowTexture } from "./textures.js";
import { PALETTE } from "./look.js";
import { TOWER_FLOOR } from "./sceneConfig.js";

const UMBRELLA = { radius: 0.9, height: 0.45, segments: 8 };
const CROWN = { radius: 0.55, detail: 0 };
const WORKER_SEGMENTS = [8, 6];
const SITE_TOP_GLOW = 0.35;
const WORKER_GLOW = 0.6;
const ROOF_SIDES = 4;

function roofGeometry() {
  const roof = new ConeGeometry(Math.SQRT1_2, 1, ROOF_SIDES);
  roof.rotateY(Math.PI / ROOF_SIDES);
  roof.translate(0, 0.5, 0);
  return roof;
}

export function createGeometries() {
  const box = new BoxGeometry(1, 1, 1);
  box.translate(0, 0.5, 0);
  return {
    box,
    roof: roofGeometry(),
    crown: new IcosahedronGeometry(CROWN.radius, CROWN.detail),
    umbrella: new ConeGeometry(UMBRELLA.radius, UMBRELLA.height, UMBRELLA.segments),
    worker: new SphereGeometry(1, ...WORKER_SEGMENTS),
  };
}

function flat(color = "#ffffff", extra = {}) {
  return new MeshStandardMaterial({ color, roughness: 0.85, flatShading: true, ...extra });
}

function floorRepeatShader(shader) {
  shader.vertexShader = shader.vertexShader.replace(
    "#include <uv_vertex>",
    `#include <uv_vertex>
#ifdef USE_INSTANCING
  float floors = max(1.0, floor(length(instanceMatrix[1].xyz) / ${TOWER_FLOOR.toFixed(2)} + 0.5));
  #ifdef USE_MAP
  vMapUv.y *= floors;
  #endif
  #ifdef USE_EMISSIVEMAP
  vEmissiveMapUv.y *= floors;
  #endif
#endif`,
  );
}

function towerSide() {
  const material = new MeshStandardMaterial({ color: "#ffffff", map: windowTexture(false), emissive: new Color("#ffffff"), emissiveMap: windowTexture(true), emissiveIntensity: 0, roughness: 0.8 });
  material.onBeforeCompile = floorRepeatShader;
  material.customProgramCacheKey = () => "hourtown-tower-side";
  return material;
}

export function createMaterials() {
  const side = towerSide();
  const top = flat("#ffffff");
  const siteSide = towerSide();
  const siteTop = flat("#ffffff", { emissive: new Color(PALETTE.sites[0]), emissiveIntensity: SITE_TOP_GLOW });
  return {
    tower: [side, side, top, top, side, side],
    towerSide: side,
    site: [siteSide, siteSide, siteTop, siteTop, siteSide, siteSide],
    siteSide,
    part: flat(),
    worker: flat(PALETTE.worker, { emissive: new Color(PALETTE.workerGlow), emissiveIntensity: WORKER_GLOW }),
  };
}

export function disposeAll(collection) {
  Object.values(collection).flat().forEach((item) => {
    item.map?.dispose();
    item.emissiveMap?.dispose();
    item.dispose();
  });
}
