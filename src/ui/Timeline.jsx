import { MONTHS_SHORT, MONTHS_FULL } from "../core/months.js";

export default function Timeline({ month, playing, onMonth, onToggle }) {
  return (
    <nav className="tl pan" aria-label="Year timeline">
      <button type="button" className="play" onClick={onToggle} aria-label={playing ? "Pause" : "Play the year"}>
        {playing ? "❚❚" : "▶"}
      </button>
      <div>
        <input type="range" min="0" max="11" step="1" value={month} aria-label="Month" aria-valuetext={MONTHS_FULL[month]} onChange={(e) => onMonth(Number(e.target.value))} />
        <div className="ticks" aria-hidden="true">
          {MONTHS_SHORT.map((name, i) => (
            <span key={name} className={i === month ? "on" : undefined}>{name}</span>
          ))}
        </div>
      </div>
    </nav>
  );
}
