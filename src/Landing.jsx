import { TAGLINE, FLOW, PRIVACY_LINE, BUILDING_NOTE } from "./copy.js";
import { skyForMonth } from "./city/look.js";

const DECEMBER = 11;

export default function Landing() {
  return (
    <main className="landing" style={{ "--sky": skyForMonth(DECEMBER) }}>
      <section className="hero pan" aria-labelledby="hero-title">
        <h1 id="hero-title">Hourtown</h1>
        <p className="tagline">{TAGLINE}</p>
        <ol className="flow" aria-label="How it works">
          {FLOW.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="actions">
          <button type="button" className="btn primary" disabled>
            Build my city
          </button>
          <button type="button" className="btn" disabled>
            See a sample city
          </button>
        </div>
        <p className="note">{BUILDING_NOTE}</p>
        <p className="privacy">{PRIVACY_LINE}</p>
      </section>
    </main>
  );
}
