import { DISTRICT_LABEL } from "../copy.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { layoutCity } from "../core/city/layout.js";
import { deploysInMonth } from "../core/summary/selectors.js";
import { WORKERS } from "../core/city/config.js";
import { buildParts, buildSiteParts } from "./parts.js";
import { createGeometries, createMaterials, disposeAll } from "./materials.js";
import { useGrowth } from "./useGrowth.js";
import { LOOK_FOLLOW } from "./sceneConfig.js";
import InstancedParts from "./InstancedParts.jsx";
import Island from "./Island.jsx";
import Lighting from "./Lighting.jsx";
import Snow from "./Snow.jsx";
import Workers from "./Workers.jsx";
import Marker from "./Marker.jsx";
import CameraRig from "./CameraRig.jsx";
import RoadMarks from "./RoadMarks.jsx";

function useLook(month, reducedMotion, startBuilt) {
  const [state] = useState(() => ({ value: startBuilt || reducedMotion ? month : 0, snow: 0 }));
  useFrame((_, delta) => {
    if (reducedMotion) state.value = month;
    else state.value += (month - state.value) * Math.min(1, delta * LOOK_FOLLOW);
  });
  return state;
}

function districtLabel(summary, canConnect) {
  if (summary.netlify) return DISTRICT_LABEL.connected;
  return canConnect ? DISTRICT_LABEL.connect : DISTRICT_LABEL.none;
}

export default function Scene({ summary, month, reducedMotion, interactive, startBuilt, rig, onPick, onSky, selected, canConnect }) {
  const layout = useMemo(() => layoutCity(summary), [summary]);
  const parts = useMemo(() => buildParts(layout), [layout]);
  const siteParts = useMemo(() => buildSiteParts(layout), [layout]);
  const geometries = useMemo(() => createGeometries(), []);
  const materials = useMemo(() => createMaterials(), []);
  useEffect(() => () => {
    disposeAll(geometries);
    disposeAll(materials);
  }, [geometries, materials]);

  const center = useMemo(() => [layout.size.width / 2, 0, layout.size.depth / 2], [layout]);
  const growth = useGrowth(parts.groups, month, { reducedMotion, startBuilt });
  const siteGrowth = useGrowth(siteParts.groups, month, { reducedMotion, startBuilt });
  const look = useLook(month, reducedMotion, startBuilt);
  const water = useRef();
  const selection = useRef(null);

  useEffect(() => {
    if (!selected) {
      selection.current = null;
      return;
    }
    const inSites = siteParts.groups.indexOf(selected);
    const index = inSites >= 0 ? inSites : parts.groups.indexOf(selected);
    const values = inSites >= 0 ? siteGrowth.values : growth.values;
    selection.current = index >= 0 ? { group: selected, index, values } : null;
  }, [selected, parts, siteParts, growth, siteGrowth]);

  const pick = interactive ? onPick : undefined;
  const workers = Math.min(WORKERS.max, deploysInMonth(summary, month));

  return (
    <>
      <Lighting lookState={look} center={center} materials={materials} water={water} onSky={onSky} />
      <CameraRig rig={rig} size={layout.size} interactive={interactive} reducedMotion={reducedMotion} />
      <Island ref={water} layout={layout} center={center} box={geometries.box} netlifyLabel={districtLabel(summary, canConnect)} />
      <RoadMarks size={layout.size} geometry={geometries.box} />
      <InstancedParts parts={parts.towers} groups={parts.groups} growth={growth} geometry={geometries.box} material={materials.tower} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={parts.boxes} groups={parts.groups} growth={growth} geometry={geometries.box} material={materials.part} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={parts.crowns} groups={parts.groups} growth={growth} geometry={geometries.crown} material={materials.part} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={parts.umbrellas} groups={parts.groups} growth={growth} geometry={geometries.umbrella} material={materials.part} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={parts.roofs} groups={parts.groups} growth={growth} geometry={geometries.roof} material={materials.part} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={siteParts.crowns} groups={siteParts.groups} growth={siteGrowth} geometry={geometries.box} material={materials.site} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={siteParts.antennas} groups={siteParts.groups} growth={siteGrowth} geometry={geometries.box} material={materials.part} groundY={parts.groundY} onPick={pick} />
      <InstancedParts parts={siteParts.towers} groups={siteParts.groups} growth={siteGrowth} geometry={geometries.box} material={materials.site} groundY={parts.groundY} onPick={pick} />
      <Workers count={workers} size={layout.size} geometry={geometries.worker} material={materials.worker} reducedMotion={reducedMotion} />
      <Snow size={layout.size} lookState={look} reducedMotion={reducedMotion} />
      <Marker selection={selection} reducedMotion={reducedMotion} />
    </>
  );
}
