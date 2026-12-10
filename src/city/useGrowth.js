import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { GROWTH } from "./sceneConfig.js";
import { stepGrowth, settleGrowth } from "./growth.js";

export function useGrowth(groups, month, { reducedMotion, startBuilt }) {
  const store = useMemo(() => ({ values: new Float32Array(groups.length), started: false }), [groups]);
  const settings = useRef({ month, reducedMotion, startBuilt });
  useEffect(() => {
    settings.current = { month, reducedMotion, startBuilt };
  }, [month, reducedMotion, startBuilt]);
  useFrame((_, delta) => {
    const { month: target, reducedMotion: still, startBuilt: built } = settings.current;
    if (still || (built && !store.started)) settleGrowth(store.values, groups, target);
    else stepGrowth(store.values, groups, target, Math.min(1, delta * GROWTH.ease));
    store.started = true;
  });
  return store;
}
