import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry } from "three";
import { SNOW } from "./look.js";
import { seededRandom } from "../core/sample/random.js";

const SNOW_SEED = 7;
const SNOW_TOP = 30;
const SNOW_PAD = 4;

export default function Snow({ size, lookState, reducedMotion }) {
  const material = useRef();
  const geometry = useMemo(() => {
    const rnd = seededRandom(SNOW_SEED);
    const points = new Float32Array(SNOW.count * 3);
    for (let k = 0; k < SNOW.count; k += 1) {
      points[k * 3] = -SNOW_PAD + rnd() * (size.width + SNOW_PAD * 2);
      points[k * 3 + 1] = rnd() * SNOW_TOP;
      points[k * 3 + 2] = -SNOW_PAD + rnd() * (size.depth + SNOW_PAD * 2);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(points, 3));
    return g;
  }, [size]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    material.current.opacity = lookState.snow;
    if (lookState.snow <= 0 || reducedMotion) return;
    const points = geometry.attributes.position.array;
    for (let k = 0; k < SNOW.count; k += 1) {
      points[k * 3 + 1] -= delta * SNOW.fallSpeed;
      if (points[k * 3 + 1] < 0) points[k * 3 + 1] = SNOW_TOP;
    }
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial ref={material} color="#ffffff" size={SNOW.size} transparent opacity={0} depthWrite={false} />
    </points>
  );
}
