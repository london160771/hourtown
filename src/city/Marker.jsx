import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PALETTE } from "./look.js";
import { MARKER, GROUND_Y } from "./sceneConfig.js";

const CONE = [0.45, 0.9, 4];
const GLOW = 0.4;

export default function Marker({ selection, reducedMotion }) {
  const mesh = useRef();
  useFrame(({ clock }) => {
    const target = selection.current;
    mesh.current.visible = Boolean(target);
    if (!target) return;
    const { group, values, index } = target;
    const top = group.kind === "y" ? GROUND_Y + values[index] + MARKER.capLift : group.top ?? MARKER.parkTop;
    const bob = reducedMotion ? 0 : Math.sin(clock.elapsedTime * MARKER.bobSpeed) * MARKER.bob;
    mesh.current.position.set(group.x, top + MARKER.lift + bob, group.z);
  });
  return (
    <mesh ref={mesh} rotation={[Math.PI, 0, 0]} visible={false}>
      <coneGeometry args={CONE} />
      <meshStandardMaterial color={PALETTE.marker} emissive={PALETTE.marker} emissiveIntensity={GLOW} flatShading />
    </mesh>
  );
}
