import { HourtownError } from "../core/errors.js";
import { NETLIFY_AUTHORIZE, OAUTH_CALLBACK_PATH, OAUTH_MESSAGE } from "../core/netlify/config.js";

const POPUP_FEATURES = "popup,width=520,height=720";
const STATE_BYTES = 16;
const POPUP_POLL_MS = 500;

export function netlifyClientId() {
  return import.meta.env.VITE_NETLIFY_CLIENT_ID || "";
}

function randomState() {
  return Array.from(crypto.getRandomValues(new Uint8Array(STATE_BYTES)), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function authorizeUrl(clientId, state, origin) {
  const params = new URLSearchParams({ client_id: clientId, response_type: "token", redirect_uri: origin + OAUTH_CALLBACK_PATH, state });
  return `${NETLIFY_AUTHORIZE}?${params}`;
}

export function readCallback(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  return { token: params.get("access_token"), state: params.get("state"), error: params.get("error") };
}

export function connectWithPopup() {
  const clientId = netlifyClientId();
  if (!clientId) return Promise.reject(new HourtownError("netlify_auth_failed", { reason: "not_configured" }));
  const state = randomState();
  const popup = window.open(authorizeUrl(clientId, state, window.location.origin), "netlify-oauth", POPUP_FEATURES);
  if (!popup) return Promise.reject(new HourtownError("netlify_auth_failed", { reason: "popup_blocked" }));
  return new Promise((resolve, reject) => {
    const done = (fn, value) => {
      window.removeEventListener("message", onMessage);
      clearInterval(watch);
      fn(value);
    };
    const onMessage = (event) => {
      if (event.origin !== window.location.origin || event.data?.type !== OAUTH_MESSAGE) return;
      const result = event.data.result;
      if (result.state !== state || !result.token) done(reject, new HourtownError("netlify_auth_failed", { reason: result.error || "denied" }));
      else done(resolve, result.token);
    };
    const watch = setInterval(() => {
      if (popup.closed) done(reject, new HourtownError("netlify_auth_failed", { reason: "closed" }));
    }, POPUP_POLL_MS);
    window.addEventListener("message", onMessage);
  });
}
