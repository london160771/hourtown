import { Vector3 } from "three";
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
  const start = new Vector3(center[0] + nudge[0], 0, center[2] + nudge[2]);
  return { want: start.clone(), focus: start.clone(), home: start.clone(), userZoom: phone ? CAMERA.phoneZoom : 1 };
}

