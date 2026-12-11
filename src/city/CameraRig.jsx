import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { CAMERA, LANDING_DRIFT } from "./sceneConfig.js";
import { viewHeight, clampZoom, clampFocus } from "./cameraMath.js";

const RIGHT = new Vector3(1, 0, -1).normalize();
const FORWARD = new Vector3(-1, 0, -1).normalize();
const OFFSET = new Vector3(...CAMERA.offset);

function usePointerControls(element, rig, size, enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const pointers = new Map();
    let pinch = 0;
    const down = (e) => {
      element.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = Math.hypot(a.x - b.x, a.y - b.y);
      }
    };
    const move = (e) => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      if (pointers.size === 1) {
        const scale = viewHeight(element.clientWidth / element.clientHeight) / rig.userZoom / element.clientHeight;
        rig.want.addScaledVector(RIGHT, -dx * scale).addScaledVector(FORWARD, (dy * scale) / CAMERA.isoDepthFactor);
        clampFocus(rig.want, size);
      }
      p.x = e.clientX;
      p.y = e.clientY;
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) rig.userZoom = clampZoom((rig.userZoom * distance) / pinch);
        pinch = distance;
      }
    };
    const up = (e) => {
      pointers.delete(e.pointerId);
      pinch = 0;
    };
    const wheel = (e) => {
      e.preventDefault();
      rig.userZoom = clampZoom(e.deltaY < 0 ? rig.userZoom * CAMERA.wheelStep : rig.userZoom / CAMERA.wheelStep);
    };
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("wheel", wheel, { passive: false });
    return () => {
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
      element.removeEventListener("wheel", wheel);
    };
  }, [element, rig, size, enabled]);
}

const RIG_POINTS = ["want", "focus", "home"];

function withVectors(rig) {
  RIG_POINTS.forEach((key) => {
    if (!(rig[key] instanceof Vector3)) rig[key] = new Vector3(rig[key].x, rig[key].y, rig[key].z);
  });
  return rig;
}

export default function CameraRig({ rig: plainRig, size, interactive, reducedMotion }) {
  const { camera, gl, size: viewport } = useThree();
  const rig = useMemo(() => withVectors(plainRig), [plainRig]);
  const drift = useMemo(() => rig.home.clone(), [rig]);
  usePointerControls(gl.domElement, rig, size, interactive);

  useFrame(({ clock }, delta) => {
    if (!interactive && !reducedMotion) {
      const t = clock.elapsedTime * LANDING_DRIFT.speed;
      rig.want.set(drift.x + Math.cos(t) * LANDING_DRIFT.radius, 0, drift.z + Math.sin(t) * LANDING_DRIFT.radius);
    }
    if (reducedMotion) rig.focus.copy(rig.want);
    else rig.focus.lerp(rig.want, Math.min(1, delta * CAMERA.ease));
    camera.position.copy(rig.focus).add(OFFSET);
    camera.lookAt(rig.focus);
    const zoom = (viewport.height / viewHeight(viewport.width / viewport.height)) * rig.userZoom;
    if (camera.zoom !== zoom) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}
