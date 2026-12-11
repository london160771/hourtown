import { useEffect, useMemo, useState } from "react";
import { aimRig, zoomRig } from "../city/cameraMath.js";
import { TOUR } from "../city/sceneConfig.js";

const OFF = -1;

function createTour({ stops, rig, setMonth, setStep }) {
  let startZoom = null;
  let timer = null;

  function frame(focus, zoom) {
    const point = focus ?? rig.home;
    aimRig(rig, point.x, point.z);
    zoomRig(rig, zoom);
  }

  function end() {
    clearTimeout(timer);
    timer = null;
    if (startZoom !== null) frame(null, startZoom);
    startZoom = null;
    setStep(OFF);
  }

  function show(index) {
    const current = stops[index];
    if (!current) {
      end();
      return;
    }
    setStep(index);
    setMonth(current.month);
    frame(current.focus, current.focus ? startZoom * TOUR.zoomIn : startZoom);
    timer = setTimeout(() => show(index + 1), current.finale ? TOUR.finaleMs : TOUR.stepMs);
  }

  function start() {
    clearTimeout(timer);
    startZoom = startZoom ?? rig.userZoom;
    show(0);
  }

  return { start, end, dispose: () => clearTimeout(timer) };
}

export function useTour({ stops, rig, setMonth }) {
  const [step, setStep] = useState(OFF);
  const controls = useMemo(() => createTour({ stops, rig, setMonth, setStep }), [stops, rig, setMonth]);
  useEffect(() => controls.dispose, [controls]);
  return { current: step === OFF ? null : stops[step] ?? null, index: step, total: stops.length, start: controls.start, end: controls.end };
}
