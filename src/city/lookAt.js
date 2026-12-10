import { SKY, SUN_COLOR, SUN_INTENSITY, SUN_ELEVATION_DEG, NIGHT, SUN_AZIMUTH, SNOW } from "./look.js";

const LAST_STEP = 10;
const DEG = Math.PI / 180;

function split(t) {
  const index = Math.max(0, Math.min(LAST_STEP, Math.floor(t)));
  return { index, fraction: Math.max(0, Math.min(1, t - index)) };
}

export function lerpNumber(track, t) {
  const { index, fraction } = split(t);
  return track[index] + (track[index + 1] - track[index]) * fraction;
}

export function lerpColorPair(track, t) {
  const { index, fraction } = split(t);
  return { from: track[index], to: track[index + 1], fraction };
}

export function lookAtMonth(t) {
  return {
    sky: lerpColorPair(SKY, t),
    sunColor: lerpColorPair(SUN_COLOR, t),
    sunIntensity: lerpNumber(SUN_INTENSITY, t),
    elevation: lerpNumber(SUN_ELEVATION_DEG, t) * DEG,
    azimuth: SUN_AZIMUTH.base + t * SUN_AZIMUTH.perMonth,
    night: lerpNumber(NIGHT, t),
    snow: Math.max(0, Math.min(1, (t - SNOW.startMonth) * SNOW.fadeRate)),
  };
}
