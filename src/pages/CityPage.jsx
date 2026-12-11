import { useCallback, useMemo, useRef, useState } from "react";
import CityCanvas from "../city/LazyCityCanvas.jsx";
import { hasWebGL, prefersReducedMotion } from "../city/webgl.js";
import { aimRig, createRig } from "../city/cameraMath.js";
import { cardFor } from "../core/city/cards.js";
import { CITY_SIZE } from "../core/city/layout.js";
import { snapshotCity } from "../city/snapshot.js";
import { CAMERA } from "../city/sceneConfig.js";
import { tourStops } from "../core/tour/stops.js";
import { useYearPlayer } from "../ui/useYearPlayer.js";
import { useTour } from "../ui/useTour.js";
import TitleCard from "../ui/TitleCard.jsx";
import Timeline from "../ui/Timeline.jsx";
import BuildingCard from "../ui/BuildingCard.jsx";
import ListView from "../ui/ListView.jsx";
import TourCaption from "../ui/TourCaption.jsx";
import PostcardButton from "../ui/PostcardButton.jsx";
import { HINT, CANVAS_LABEL, TOUR_TEXT } from "../copy.js";

function paintSky(color) {
  document.body.style.backgroundColor = `#${color.getHexString()}`;
}

const POSTCARD_FOCUS = { x: CITY_SIZE.width / 2 + CAMERA.focusNudge[0], z: CITY_SIZE.depth / 2 + CAMERA.focusNudge[2] };

function useSnapshot() {
  const three = useRef(null);
  const ready = useCallback((state) => {
    three.current = state;
  }, []);
  const snapshot = useCallback((frame) => snapshotCity(three.current, { ...frame, focus: POSTCARD_FOCUS }), []);
  return { ready, snapshot };
}

export default function CityPage({ summary, actions, notice, canConnect = false }) {
  const webgl = useMemo(() => hasWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const [view, setView] = useState(webgl ? "city" : "list");
  const [selected, setSelected] = useState(null);
  const { month, playing, setMonth, toggle } = useYearPlayer({ autoBuild: webgl && !reducedMotion });
  const rig = useMemo(() => createRig([CITY_SIZE.width / 2, 0, CITY_SIZE.depth / 2], window.innerWidth / window.innerHeight), []);
  const stops = useMemo(() => tourStops(summary), [summary]);
  const tour = useTour({ stops, rig, setMonth });
  const { ready, snapshot } = useSnapshot();
  const card = selected ? cardFor(summary, selected.item, month) : null;
  const hidden = selected && selected.month > month;
  const touring = tour.current !== null;
  const { end: endTour, start: startTour } = tour;

  const pick = useCallback(
    (group) => {
      endTour();
      setSelected(group);
      aimRig(rig, group.x, group.z);
    },
    [rig, endTour],
  );
  const close = useCallback(() => setSelected(null), []);
  const changeView = (next) => {
    setView(next);
    endTour();
    if (next === "list") setSelected(null);
  };
  const beginTour = () => {
    setSelected(null);
    setView("city");
    startTour();
  };
  const scrub = (value) => {
    endTour();
    setMonth(value);
  };
  const playPause = () => {
    endTour();
    toggle();
  };

  const tools = webgl && view === "city" && (
    <div className="actions tools">
      <button type="button" className="btn" onClick={touring ? endTour : beginTour} aria-pressed={touring}>
        {touring ? TOUR_TEXT.stop : TOUR_TEXT.button}
      </button>
      <PostcardButton snapshot={snapshot} summary={summary} month={month} />
    </div>
  );

  return (
    <main className={touring ? "city-page touring" : "city-page"}>
      {webgl && (
        <CityCanvas
          label={CANVAS_LABEL}
          summary={summary}
          month={month}
          reducedMotion={reducedMotion}
          interactive
          startBuilt={!webgl || reducedMotion}
          rig={rig}
          onPick={pick}
          onSky={paintSky}
          onReady={ready}
          selected={hidden ? null : selected}
          onMissed={close}
          canConnect={canConnect}
        />
      )}
      <TitleCard summary={summary} month={month} view={view} onView={webgl ? changeView : undefined} actions={actions} notice={notice} tools={tools} />
      {webgl && <p className="hint pan">{HINT}</p>}
      <Timeline month={month} playing={playing} onMonth={scrub} onToggle={playPause} />
      <BuildingCard card={hidden || touring ? null : card} onClose={close} />
      <TourCaption tour={tour} />
      {view === "list" && <ListView summary={summary} noWebGL={!webgl} />}
    </main>
  );
}
