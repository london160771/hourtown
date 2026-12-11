import { useLayoutEffect, useMemo, useRef } from "react";
import { Object3D } from "three";
import { GRID } from "../core/city/config.js";
import { PALETTE } from "./look.js";
import { ROAD_MARK } from "./sceneConfig.js";
import { roadDashes } from "./roads.js";

const dummy = new Object3D();

export default function RoadMarks({ size, geometry }) {
  const mesh = useRef();
  const dashes = useMemo(() => roadDashes(size, GRID), [size]);
  useLayoutEffect(() => {
    dashes.forEach((d, i) => {
      const alongX = d.along === "x";
      dummy.position.set(d.x, ROAD_MARK.y, d.z);
      dummy.scale.set(alongX ? ROAD_MARK.dash : ROAD_MARK.width, ROAD_MARK.height, alongX ? ROAD_MARK.width : ROAD_MARK.dash);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [dashes]);
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, dashes.length]} receiveShadow>
      <meshStandardMaterial color={PALETTE.roadMark} roughness={0.9} />
    </instancedMesh>
  );
}
