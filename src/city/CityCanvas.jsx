import { Canvas } from "@react-three/fiber";
import { PCFShadowMap } from "three";
import Scene from "./Scene.jsx";
import { CAMERA } from "./sceneConfig.js";

const DPR = [1, 2];

export default function CityCanvas({ label, onMissed, onReady, className = "city-canvas", ...sceneProps }) {
  return (
    <Canvas
      className={className}
      orthographic
      flat
      shadows={{ type: PCFShadowMap }}
      dpr={DPR}
      camera={{ position: CAMERA.offset, near: CAMERA.near, far: CAMERA.far, zoom: 1 }}
      onPointerMissed={onMissed}
      onCreated={onReady}
      aria-label={label}
      role="img"
    >
      <Scene {...sceneProps} />
    </Canvas>
  );
}
