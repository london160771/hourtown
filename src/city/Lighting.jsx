import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Color } from "three";
import { lookAtMonth } from "./lookAt.js";
import { HEMI, WATER, WINDOW_GLOW, SUN_DISTANCE } from "./look.js";
import { SHADOW, LIGHT_SCALE } from "./sceneConfig.js";

function mix(target, pair, scratch) {
  return target.set(pair.from).lerp(scratch.set(pair.to), pair.fraction);
}

export default function Lighting({ lookState, center, materials, water, onSky }) {
  const sun = useRef();
  const hemi = useRef();
  const target = useRef();
  useEffect(() => {
    sun.current.target = target.current;
  }, []);
  const scene = useThree((state) => state.scene);
  const size = useThree((state) => state.size);
  const shadowSize = size.width < SHADOW.phoneWidth ? SHADOW.phone : SHADOW.desktop;
  const scratch = useMemo(() => ({ tmp: new Color(), sky: new Color(), deep: new Color(WATER.deep), nightTint: new Color(HEMI.night), white: new Color(HEMI.sky) }), []);

  useFrame(() => {
    const look = lookAtMonth(lookState.value);
    const sky = mix(scratch.sky, look.sky, scratch.tmp);
    if (!scene.background) scene.background = new Color();
    scene.background.copy(sky);
    onSky(sky);
    water.current?.material.color.copy(sky).lerp(scratch.deep, WATER.mix);
    mix(sun.current.color, look.sunColor, scratch.tmp);
    sun.current.intensity = look.sunIntensity * LIGHT_SCALE;
    sun.current.position.set(
      center[0] + Math.cos(look.elevation) * Math.cos(look.azimuth) * SUN_DISTANCE,
      Math.sin(look.elevation) * SUN_DISTANCE,
      center[2] + Math.cos(look.elevation) * Math.sin(look.azimuth) * SUN_DISTANCE,
    );
    hemi.current.intensity = (HEMI.base - look.night * HEMI.nightDrop) * LIGHT_SCALE;
    hemi.current.color.copy(scratch.white).lerp(scratch.nightTint, look.night);
    materials.towerSide.emissiveIntensity = look.night * WINDOW_GLOW.lit;
    materials.siteSide.emissiveIntensity = WINDOW_GLOW.tealBase + look.night * WINDOW_GLOW.tealNight;
    lookState.snow = look.snow;
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={[HEMI.sky, HEMI.ground, HEMI.base * LIGHT_SCALE]} />
      <directionalLight
        ref={sun}
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={SHADOW.bias}
        shadow-camera-left={-SHADOW.extent}
        shadow-camera-right={SHADOW.extent}
        shadow-camera-top={SHADOW.extent}
        shadow-camera-bottom={-SHADOW.extent}
        shadow-camera-near={SHADOW.near}
        shadow-camera-far={SHADOW.far}
      />
      <object3D ref={target} position={center} />
    </>
  );
}
