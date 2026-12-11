import { useEffect, useMemo, useState } from "react";
import ComparePane from "./ComparePane.jsx";
import Timeline from "../ui/Timeline.jsx";
import { hasWebGL, prefersReducedMotion } from "../city/webgl.js";
import { useYearPlayer } from "../ui/useYearPlayer.js";
import { loadCity } from "../services/cities.js";
import { useNoIndex } from "../useNoIndex.js";
import { COMPARE_TEXT, LOADING_CITY, SAVE_ERROR_TEXT } from "../copy.js";

const LOADING = { status: "loading", message: LOADING_CITY };

function settle(outcome) {
  if (outcome.status === "fulfilled") return { status: "ready", summary: outcome.value };
  return { status: "error", message: SAVE_ERROR_TEXT[outcome.reason?.code] ?? COMPARE_TEXT.missing };
}

export default function ComparePage({ left, right, navigate }) {
  useNoIndex();
  const key = `${left}/${right}`;
  const webgl = useMemo(() => hasWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const { month, playing, setMonth, toggle } = useYearPlayer({ autoBuild: webgl && !reducedMotion });
  const [loaded, setLoaded] = useState({ key: null, results: [LOADING, LOADING] });
  const results = loaded.key === key ? loaded.results : [LOADING, LOADING];

  useEffect(() => {
    let live = true;
    Promise.allSettled([loadCity(left), loadCity(right)]).then((outcomes) => live && setLoaded({ key, results: outcomes.map(settle) }));
    return () => {
      live = false;
    };
  }, [key, left, right]);

  return (
    <main className="compare-page">
      <header className="compare-bar pan">
        <h1>Hourtown</h1>
        <p className="compare-title">{COMPARE_TEXT.title}</p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => navigate(`/compare/${right}/${left}`)}>{COMPARE_TEXT.swap}</button>
          <button type="button" className="btn primary" onClick={() => navigate("/")}>Build your own</button>
        </div>
      </header>
      <div className="panes">
        <ComparePane key={`a-${left}`} label={COMPARE_TEXT.left} result={results[0]} month={month} webgl={webgl} reducedMotion={reducedMotion} />
        <ComparePane key={`b-${right}`} label={COMPARE_TEXT.right} result={results[1]} month={month} webgl={webgl} reducedMotion={reducedMotion} />
      </div>
      <Timeline month={month} playing={playing} onMonth={setMonth} onToggle={toggle} />
    </main>
  );
}
