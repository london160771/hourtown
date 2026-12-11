import { useMemo, useState } from "react";
import CityCanvas from "./city/LazyCityCanvas.jsx";
import { hasWebGL, prefersReducedMotion } from "./city/webgl.js";
import { createRig } from "./city/cameraMath.js";
import { CITY_SIZE } from "./core/city/layout.js";
import { LANDING_MONTH } from "./city/sceneConfig.js";
import UploadPanel from "./ui/UploadPanel.jsx";
import sample from "./data/sample-city.json";
import { TAGLINE, FLOW, PRIVACY_LINE, PRIVACY_LINK, SAMPLE_TAG } from "./copy.js";

function paintSky(color) {
  document.body.style.backgroundColor = `#${color.getHexString()}`;
}

export default function Landing({ navigate, onBuilt }) {
  const [uploading, setUploading] = useState(false);
  const webgl = useMemo(() => hasWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const rig = useMemo(() => createRig([CITY_SIZE.width / 2, 0, CITY_SIZE.depth / 2], window.innerWidth / window.innerHeight), []);

  return (
    <main className="landing">
      {webgl && (
        <div className="landing-city" aria-hidden="true">
          <CityCanvas label={SAMPLE_TAG} summary={sample} month={LANDING_MONTH} reducedMotion={reducedMotion} interactive={false} startBuilt rig={rig} onSky={paintSky} selected={null} />
        </div>
      )}
      {uploading ? (
        <UploadPanel onBuilt={onBuilt} onSample={() => navigate("/sample")} onClose={() => setUploading(false)} />
      ) : (
        <section className="hero pan" aria-labelledby="hero-title">
          <h1 id="hero-title" className="brand"><img src="/logo.svg" alt="" width="44" height="44" />Hourtown</h1>
          <p className="tagline">{TAGLINE}</p>
          <ol className="flow" aria-label="How it works">
            {FLOW.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="actions">
            <button type="button" className="btn primary" onClick={() => setUploading(true)}>Build my city</button>
            <button type="button" className="btn" onClick={() => navigate("/sample")}>See a sample city</button>
          </div>
          <p className="privacy">{PRIVACY_LINE} <a href="/privacy">{PRIVACY_LINK}</a></p>
          {webgl && <p className="tag">Background: {SAMPLE_TAG.toLowerCase()}</p>}
        </section>
      )}
    </main>
  );
}
