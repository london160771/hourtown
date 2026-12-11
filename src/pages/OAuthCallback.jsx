import { useEffect } from "react";
import { OAUTH_MESSAGE } from "../core/netlify/config.js";
import { readCallback } from "../services/netlifyAuth.js";
import { NETLIFY_TEXT } from "../copy.js";

export default function OAuthCallback() {
  useEffect(() => {
    const result = readCallback(window.location.hash);
    window.history.replaceState(null, "", window.location.pathname);
    if (window.opener) {
      window.opener.postMessage({ type: OAUTH_MESSAGE, result }, window.location.origin);
      window.close();
    }
  }, []);
  return (
    <main className="landing">
      <section className="hero pan">
        <h1>Hourtown</h1>
        <p className="tagline">{NETLIFY_TEXT.callback}</p>
      </section>
    </main>
  );
}
