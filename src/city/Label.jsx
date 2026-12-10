import { useEffect, useMemo } from "react";
import { labelTexture, LABEL_ASPECT } from "./textures.js";

export default function Label({ text, position, width }) {
  const texture = useMemo(() => labelTexture(text), [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite position={position} scale={[width, width / LABEL_ASPECT, 1]}>
      <spriteMaterial map={texture} transparent />
    </sprite>
  );
}
