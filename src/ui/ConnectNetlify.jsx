import { useState } from "react";
import { NETLIFY_TEXT } from "../copy.js";

function failureText(error) {
  return NETLIFY_TEXT.failed[error?.detail?.reason] ?? NETLIFY_TEXT.failed.default;
}

export default function ConnectNetlify({ status, error, onConnect, onToken }) {
  const [showToken, setShowToken] = useState(false);
  const [token, setToken] = useState("");
  if (status === "connected") return <p className="tag">{NETLIFY_TEXT.connected}</p>;
  const busy = status === "connecting";
  const submit = (event) => {
    event.preventDefault();
    if (token.trim()) onToken(token.trim());
  };
  return (
    <div className="share">
      <button type="button" className="btn" onClick={onConnect} disabled={busy}>{busy ? NETLIFY_TEXT.connecting : NETLIFY_TEXT.connect}</button>
      <p className="tag">{NETLIFY_TEXT.why}</p>
      {error && <p className="tag notice" role="alert">{failureText(error)}</p>}
      {showToken ? (
        <form className="share-row" onSubmit={submit}>
          <input className="share-link" type="password" autoComplete="off" aria-label={NETLIFY_TEXT.tokenLabel} value={token} onChange={(e) => setToken(e.target.value)} />
          <button type="submit" className="btn" disabled={busy}>{NETLIFY_TEXT.tokenUse}</button>
        </form>
      ) : (
        <button type="button" className="link-button" onClick={() => setShowToken(true)}>{NETLIFY_TEXT.tokenToggle}</button>
      )}
    </div>
  );
}
