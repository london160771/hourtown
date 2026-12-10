import { PRIVACY_PAGE } from "../copy.js";

export default function Privacy({ navigate }) {
  return (
    <main className="landing">
      <section className="hero pan privacy-page" aria-labelledby="privacy-title">
        <h1 id="privacy-title">{PRIVACY_PAGE.title}</h1>
        <p className="tagline">{PRIVACY_PAGE.intro}</p>
        <dl>
          {PRIVACY_PAGE.points.map((point) => (
            <div key={point.head}>
              <dt>{point.head}</dt>
              <dd>{point.body}</dd>
            </div>
          ))}
        </dl>
        <div className="actions">
          <button type="button" className="btn primary" onClick={() => navigate("/")}>Build your own</button>
        </div>
      </section>
    </main>
  );
}
