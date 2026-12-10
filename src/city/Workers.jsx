import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D } from "three";
import { WORKERS } from "../core/city/config.js";
import { WORKER } from "./sceneConfig.js";

const dummy = new Object3D();

export default function Workers({ count, size, geometry, material, reducedMotion }) {
  const mesh = useRef();
  const district = size.width - size.netlifyX;
  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    for (let k = 0; k < WORKERS.max; k += 1) {
      const visible = k < count;
      const p = (t * WORKER.walkSpeed + k * WORKER.stagger) % 1;
      const q = p < 0.5 ? p * 2 : 2 - p * 2;
      const hop = reducedMotion ? 0 : Math.abs(Math.sin(t * WORKER.hopSpeed + k)) * WORKER.hop;
      dummy.position.set(size.netlifyX + (k % 2 ? WORKER.edge : district - WORKER.edge), WORKER.y + hop, WORKER.edge + q * (size.depth - WORKER.edge * 2));
      dummy.scale.setScalar(visible ? WORKER.radius : 0);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(k, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={mesh} args={[geometry, material, WORKERS.max]} frustumCulled={false} castShadow />;
}
