import { useCallback, useMemo } from "react";
import CityCanvas from "../city/LazyCityCanvas.jsx";
import { aimRig, createRig, zoomRig } from "../city/cameraMath.js";
import { CITY_SIZE } from "../core/city/layout.js";
import { statsThrough } from "../core/summary/selectors.js";
import { displayHours } from "../core/format.js";
import { MONTHS_SHORT } from "../core/months.js";
import { AI_TAG, RULES_TAG, CANVAS_LABEL, COMPARE_TEXT } from "../copy.js";

const STACKED_WIDTH = 700;
const PANE_ZOOM = 1.45;

function paneAspect() {
  const stacked = window.innerWidth < STACKED_WIDTH;
  return stacked ? (2 * window.innerWidth) / window.innerHeight : window.innerWidth / 2 / window.innerHeight;
}

function ignoreSky() {}

function PaneHead({ label, result, month }) {
  if (result.status !== "ready") {
    return (
      <div className="pane-head pan">
        <p className="k">{label}</p>
        <p className="tag notice" role={result.status === "error" ? "alert" : "status"}>{result.message}</p>
      </div>
    );
  }
  const { summary } = result;
  const stats = statsThrough(summary, month);
  return (
    <div className="pane-head pan">
      <p className="k">{`${label} · ${summary.year} · through ${MONTHS_SHORT[month]}`}</p>
      <div className="stats" aria-live="polite">
        <span className="st"><b>{displayHours(stats.meetingHours)}</b> h meetings</span>
        <span className="st"><b>{displayHours(stats.focusHours)}</b> h focus</span>
        {stats.deploys !== null && <span className="st t"><b>{stats.deploys}</b> deploys</span>}
      </div>
      <p className="tag">{summary.sortedBy === "ai" ? AI_TAG : RULES_TAG}</p>
    </div>
  );
}

export default function ComparePane({ label, result, month, webgl, reducedMotion }) {
  const rig = useMemo(() => {
    const paneRig = createRig([CITY_SIZE.width / 2, 0, CITY_SIZE.depth / 2], paneAspect());
    zoomRig(paneRig, paneRig.userZoom * PANE_ZOOM);
    return paneRig;
  }, []);
  const pick = useCallback((group) => aimRig(rig, group.x, group.z), [rig]);
  return (
    <section className="pane" aria-label={label}>
      {webgl && result.status === "ready" && (
        <CityCanvas
          className="pane-canvas"
          label={`${label}: ${CANVAS_LABEL}`}
          summary={result.summary}
          month={month}
          reducedMotion={reducedMotion}
          interactive
          startBuilt={reducedMotion}
          rig={rig}
          onPick={pick}
          onSky={ignoreSky}
          selected={null}
        />
      )}
      <PaneHead label={label} result={result} month={month} />
      {!webgl && result.status === "ready" && <p className="tag pane-nogl">{COMPARE_TEXT.noWebGL}</p>}
    </section>
  );
}
