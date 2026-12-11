import { TOUR_TEXT } from "../copy.js";

export default function TourCaption({ tour }) {
  const { current, index, total, end } = tour;
  if (!current) return null;
  const kicker = current.finale ? TOUR_TEXT.finaleKicker : `${TOUR_TEXT.monthKicker} ${index + 1} / ${total - 1}`;
  return (
    <aside className="narration pan" aria-live="polite">
      <button type="button" className="x" onClick={end} aria-label={TOUR_TEXT.stop}>×</button>
      <p className="k">{kicker}</p>
      <h3>{current.title}</h3>
      <p className={current.finale ? "said report-said" : "said"}>{current.text}</p>
    </aside>
  );
}
