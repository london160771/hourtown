import { forwardRef } from "react";
import { PALETTE } from "./look.js";
import { ISLAND, WATER_SIZE, WATER_Y, SIDEWALK, PODIUM } from "./sceneConfig.js";
import Label from "./Label.jsx";
import { MONTHS_FULL } from "../core/months.js";
import { LABEL, SITE } from "../core/city/config.js";

const GRASS = { y: -0.05, height: 0.35 };
const EDGE = { y: 0.05, height: 0.2, pad: 0.5 };
const DISTRICT_GLOW = { ground: 0.25, edge: 0.9 };
const LABEL_Y = 1.1;

function Slab({ geometry, position, scale, color, emissive, emissiveIntensity = 0 }) {
  return (
    <mesh geometry={geometry} position={position} scale={scale} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.85} flatShading emissive={emissive || "#000000"} emissiveIntensity={emissiveIntensity} />
    </mesh>
  );
}

const Island = forwardRef(function Island({ layout, center, box, netlifyLabel }, waterRef) {
  const { size, districts, sites } = layout;
  const podium = SITE.width + PODIUM.pad;
  const district = size.width - size.netlifyX;
  return (
    <group>
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[center[0], WATER_Y, center[2]]} receiveShadow>
        <planeGeometry args={[WATER_SIZE, WATER_SIZE]} />
        <meshStandardMaterial color={PALETTE.water} roughness={0.4} />
      </mesh>
      <Slab geometry={box} position={[center[0], ISLAND.rockY, center[2]]} scale={[size.width + ISLAND.rockPad, ISLAND.rockHeight, size.depth + ISLAND.rockPad]} color={PALETTE.islandRock} />
      <Slab geometry={box} position={[center[0], ISLAND.topY, center[2]]} scale={[size.width + ISLAND.topPad, ISLAND.topHeight, size.depth + ISLAND.topPad]} color={PALETTE.islandTop} />
      {districts.map((d) => (
        <group key={d.month}>
          <Slab geometry={box} position={[d.x + district / 2, SIDEWALK.y, d.z + district / 2]} scale={[district + SIDEWALK.pad * 2, SIDEWALK.height, district + SIDEWALK.pad * 2]} color={PALETTE.sidewalk} />
          <Slab geometry={box} position={[d.x + district / 2, GRASS.y, d.z + district / 2]} scale={[district, GRASS.height, district]} color={PALETTE.grass} />
          <Label text={MONTHS_FULL[d.month]} position={[d.x + district / 2, LABEL_Y, d.z + district + LABEL.offset]} width={LABEL.monthWidth} />
        </group>
      ))}
      <Slab geometry={box} position={[size.netlifyX + district / 2, GRASS.y, size.depth / 2]} scale={[district, GRASS.height, size.depth]} color={PALETTE.districtGround} emissive={PALETTE.districtEmissive} emissiveIntensity={DISTRICT_GLOW.ground} />
      <Slab geometry={box} position={[size.netlifyX + district / 2, EDGE.y, size.depth / 2]} scale={[district + EDGE.pad, EDGE.height, size.depth + EDGE.pad]} color={PALETTE.districtEdge} emissive={PALETTE.districtEdge} emissiveIntensity={DISTRICT_GLOW.edge} />
      {sites.map((site) => (
        <Slab key={site.siteIndex} geometry={box} position={[site.x, PODIUM.y, site.z]} scale={[podium, PODIUM.height, podium]} color={PALETTE.sitePodium} emissive={PALETTE.districtEdge} emissiveIntensity={PODIUM.glow} />
      ))}
      <Label text={netlifyLabel} position={[size.netlifyX + district / 2, LABEL_Y, size.depth + LABEL.offset + 0.1]} width={LABEL.districtWidth} />
    </group>
  );
});

export default Island;
