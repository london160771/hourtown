export const CAMERA = {
  offset: [60, 60, 60],
  near: 1,
  far: 500,
  minViewHeight: 44,
  viewHeightPerAspect: 84,
  zoomMin: 0.7,
  zoomMax: 3.2,
  wheelStep: 1.1,
  phoneAspect: 0.8,
  phoneZoom: 2.1,
  ease: 4,
  focusNudge: [-3, 0, -6],
  phoneFocusNudge: [-4, 0, -2],
  panMargin: 3,
  isoDepthFactor: 0.577,
  tapSlop: 6,
};
export const GROWTH = { ease: 5, visibleAbove: 0.01, pickableAbove: 0.3 };
export const LOOK_FOLLOW = 2.5;
export const PLAY = { stepMs: 800, startDelayMs: 500 };
export const TOUR = { stepMs: 2600, finaleMs: 9000, zoomIn: 1.7 };
export const TOWER_FLOOR = 1.1;
export const GROUND_Y = 0.3;
export const SHADOW = { desktop: 2048, phone: 1024, extent: 45, near: 1, far: 220, bias: -0.0006, phoneWidth: 700 };
export const ISLAND = { rockY: -3, rockHeight: 2.6, rockPad: 3.4, topY: -0.4, topHeight: 0.6, topPad: 3 };
export const WATER_SIZE = 600;
export const WATER_Y = -2.4;
export const MARKER = { lift: 1, bob: 0.2, bobSpeed: 4, parkTop: 1.8, capLift: 0.5 };
export const WORKER = { radius: 0.2, y: 0.45, hop: 0.12, hopSpeed: 6, walkSpeed: 0.06, stagger: 0.137, edge: 1 };
export const LANDING_DRIFT = { speed: 0.05, radius: 6 };
export const LANDING_MONTH = 11;
export const LIGHT_SCALE = Math.PI;
export const ROAD_MARK = { dash: 0.7, gap: 0.9, width: 0.14, height: 0.02, y: 0.2 };
export const SIDEWALK = { pad: 0.55, y: -0.1, height: 0.36 };
export const PODIUM = { pad: 1.1, y: 0.3, height: 0.22, glow: 0.5 };
