import { Vector2, Vector3 } from "three";
import { CAMERA } from "./sceneConfig.js";
import { viewHeight } from "./cameraMath.js";

const OFFSET = new Vector3(...CAMERA.offset);
const FRAME_KEYS = ["left", "right", "top", "bottom", "zoom"];

function frameCamera(camera, { width, height, zoom }, focus) {
  camera.left = -width / 2;
  camera.right = width / 2;
  camera.top = height / 2;
  camera.bottom = -height / 2;
  camera.zoom = (height / viewHeight(width / height)) * zoom;
  camera.position.copy(focus).add(OFFSET);
  camera.lookAt(focus);
  camera.updateProjectionMatrix();
}

export function snapshotCity({ gl, scene, camera }, { width, height, zoom, focus }) {
  const size = gl.getSize(new Vector2());
  const pixelRatio = gl.getPixelRatio();
  const saved = { frame: Object.fromEntries(FRAME_KEYS.map((key) => [key, camera[key]])), position: camera.position.clone(), quaternion: camera.quaternion.clone() };
  const copy = document.createElement("canvas");
  copy.width = width;
  copy.height = height;
  try {
    gl.setPixelRatio(1);
    gl.setSize(width, height, false);
    frameCamera(camera, { width, height, zoom }, new Vector3(focus.x, 0, focus.z));
    gl.render(scene, camera);
    copy.getContext("2d").drawImage(gl.domElement, 0, 0, width, height);
  } finally {
    gl.setPixelRatio(pixelRatio);
    gl.setSize(size.x, size.y, false);
    Object.assign(camera, saved.frame);
    camera.position.copy(saved.position);
    camera.quaternion.copy(saved.quaternion);
    camera.updateProjectionMatrix();
    gl.render(scene, camera);
  }
  return copy;
}
