import { Canvas } from "@react-three/fiber";
import { PCFShadowMap } from "three";
import Scene from "./Scene.jsx";
import { CAMERA } from "./sceneConfig.js";

const DPR = [1, 2];

export default function CityCanvas({ label, onMissed, ...sceneProps }) {
  return (
    <Canvas
      className="city-canvas"
      orthographic
      flat
      shadows={{ type: PCFShadowMap }}
      dpr={DPR}
      camera={{ position: CAMERA.offset, near: CAMERA.near, far: CAMERA.far, zoom: 1 }}
      onPointerMissed={onMissed}
      aria-label={label}
      role="img"
    >
      <Scene {...sceneProps} />
    </Canvas>
  );
}
