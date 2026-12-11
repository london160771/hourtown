import { CAMERA } from "./sceneConfig.js";

export function viewHeight(aspect) {
  return Math.max(CAMERA.minViewHeight, CAMERA.viewHeightPerAspect / aspect);
}

export function clampZoom(zoom) {
  return Math.max(CAMERA.zoomMin, Math.min(CAMERA.zoomMax, zoom));
}

export function clampFocus(focus, size) {
  focus.x = Math.max(-CAMERA.panMargin, Math.min(size.width + CAMERA.panMargin, focus.x));
  focus.z = Math.max(-CAMERA.panMargin, Math.min(size.depth + CAMERA.panMargin, focus.z));
  return focus;
}

export function isPhoneShape(aspect) {
  return aspect < CAMERA.phoneAspect;
}

export function createRig(center, aspect) {
  const phone = isPhoneShape(aspect);
  const nudge = phone ? CAMERA.phoneFocusNudge : CAMERA.focusNudge;
  const point = () => ({ x: center[0] + nudge[0], y: 0, z: center[2] + nudge[2] });
  return { want: point(), focus: point(), home: point(), userZoom: phone ? CAMERA.phoneZoom : 1 };
}

export function aimRig(rig, x, z) {
  rig.want.x = x;
  rig.want.z = z;
}

export function zoomRig(rig, zoom) {
  rig.userZoom = clampZoom(zoom);
}
