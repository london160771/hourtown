import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Object3D } from "three";
import { GROWTH, CAMERA } from "./sceneConfig.js";

const dummy = new Object3D();

function placePart(part, group, value) {
  const [px, py, pz] = part.position;
  const [sx, sy, sz] = part.scale;
  dummy.rotation.set(...part.rotation);
  if (value < GROWTH.visibleAbove) {
    dummy.position.set(group.x, 0, group.z);
    dummy.scale.setScalar(0);
  } else if (part.onTop) {
    dummy.position.set(group.x + px, py + value, group.z + pz);
    dummy.scale.set(sx, sy, sz);
  } else if (group.kind === "y") {
    dummy.position.set(group.x + px, py, group.z + pz);
    dummy.scale.set(sx, sy * value, sz);
  } else {
    const v = value;
    dummy.position.set(group.x + px * v, py * v, group.z + pz * v);
    dummy.scale.set(sx * v, sy * v, sz * v);
  }
  dummy.updateMatrix();
  return dummy.matrix;
}

export default function InstancedParts({ parts, groups, growth, geometry, material, groundY, onPick, castShadow = true }) {
  const mesh = useRef();
  const colors = useMemo(() => parts.map((p) => new Color(p.color)), [parts]);

  useLayoutEffect(() => {
    if (!mesh.current) return;
    colors.forEach((color, i) => mesh.current.setColorAt(i, color));
    mesh.current.instanceColor.needsUpdate = true;
  }, [colors]);

  useFrame(() => {
    if (!mesh.current) return;
    const values = growth.values;
    parts.forEach((part, i) => {
      mesh.current.setMatrixAt(i, placePart(part, groups[part.group], values[part.group]));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.boundingSphere = null;
    mesh.current.boundingBox = null;
  });

  const handleClick = (event) => {
    if (event.delta > CAMERA.tapSlop) return;
    const part = parts[event.instanceId];
    if (!part || growth.values[part.group] < GROWTH.pickableAbove) return;
    event.stopPropagation();
    onPick(groups[part.group]);
  };

  if (parts.length === 0) return null;
  return (
    <instancedMesh
      ref={mesh}
      key={parts.length}
      args={[geometry, material, parts.length]}
      position={[0, groundY, 0]}
      castShadow={castShadow}
      receiveShadow
      frustumCulled={false}
      onClick={onPick ? handleClick : undefined}
    />
  );
}
