import { useCallback, useMemo, useState } from "react";
import CityCanvas from "../city/LazyCityCanvas.jsx";
import { hasWebGL, prefersReducedMotion } from "../city/webgl.js";
import { aimRig, createRig } from "../city/cameraMath.js";
import { cardFor } from "../core/city/cards.js";
import { CITY_SIZE } from "../core/city/layout.js";
import { useYearPlayer } from "../ui/useYearPlayer.js";
import TitleCard from "../ui/TitleCard.jsx";
import Timeline from "../ui/Timeline.jsx";
import BuildingCard from "../ui/BuildingCard.jsx";
import ListView from "../ui/ListView.jsx";
import { HINT, CANVAS_LABEL } from "../copy.js";

function paintSky(color) {
  document.body.style.backgroundColor = `#${color.getHexString()}`;
}

export default function CityPage({ summary, actions, notice, canConnect = false }) {
  const webgl = useMemo(() => hasWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const [view, setView] = useState(webgl ? "city" : "list");
  const [selected, setSelected] = useState(null);
  const { month, playing, setMonth, toggle } = useYearPlayer({ autoBuild: webgl && !reducedMotion });
  const rig = useMemo(() => createRig([CITY_SIZE.width / 2, 0, CITY_SIZE.depth / 2], window.innerWidth / window.innerHeight), []);
  const card = selected ? cardFor(summary, selected.item, month) : null;
  const hidden = selected && selected.month > month;

  const pick = useCallback(
    (group) => {
      setSelected(group);
      aimRig(rig, group.x, group.z);
    },
    [rig],
  );
  const close = useCallback(() => setSelected(null), []);
  const changeView = (next) => {
    setView(next);
    if (next === "list") setSelected(null);
  };

  return (
    <main className="city-page">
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
          selected={hidden ? null : selected}
          onMissed={close}
          canConnect={canConnect}
        />
      )}
      <TitleCard summary={summary} month={month} view={view} onView={webgl ? changeView : undefined} actions={actions} notice={notice} />
      {webgl && <p className="hint pan">{HINT}</p>}
      <Timeline month={month} playing={playing} onMonth={setMonth} onToggle={toggle} />
      <BuildingCard card={hidden ? null : card} onClose={close} />
      {view === "list" && <ListView summary={summary} noWebGL={!webgl} />}
    </main>
  );
}
