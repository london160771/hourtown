import { useState } from "react";
import { deleteCity, forgetDeleteKey, rememberDeleteKey, saveCity, shareUrl } from "../services/cities.js";
import { SHARE, SAVE_ERROR_TEXT, NETLIFY_TEXT } from "../copy.js";
import CompareForm from "./CompareForm.jsx";

function errorText(error) {
  return SAVE_ERROR_TEXT[error?.code] ?? SAVE_ERROR_TEXT.save_failed;
}

export default function SharePanel({ summary, includeDistrict, onIncludeDistrict, navigate }) {
  const [state, setState] = useState({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const share = async () => {
    setState({ status: "saving" });
    try {
      const { slug, deleteKey } = await saveCity(summary);
      setState({ status: "shared", slug, deleteKey, keyKept: rememberDeleteKey(slug, deleteKey) });
    } catch (error) {
      setState({ status: "idle", error: errorText(error) });
    }
  };

  const remove = async () => {
    try {
      await deleteCity(state.slug, state.deleteKey);
      forgetDeleteKey(state.slug);
      setState({ status: "idle", message: SHARE.removed });
    } catch (error) {
      setState({ ...state, error: errorText(error) });
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl(state.slug));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (state.status !== "shared") {
    return (
      <div className="share">
        <button type="button" className="btn" onClick={share} disabled={state.status === "saving"}>
          {state.status === "saving" ? SHARE.saving : SHARE.button}
        </button>
        <p className="tag">{SHARE.note}</p>
        {includeDistrict !== null && (
          <label className="tag check">
            <input type="checkbox" checked={includeDistrict} onChange={(e) => onIncludeDistrict(e.target.checked)} /> {NETLIFY_TEXT.includeInShare}
          </label>
        )}
        {state.error && <p className="tag notice" role="alert">{state.error}</p>}
        {state.message && <p className="tag" role="status">{state.message}</p>}
      </div>
    );
  }

  return (
    <div className="share">
      <label className="tag" htmlFor="share-link">{SHARE.linkLabel}</label>
      <div className="share-row">
        <input id="share-link" className="share-link" readOnly value={shareUrl(state.slug)} onFocus={(e) => e.target.select()} />
        <button type="button" className="btn primary" onClick={copy}>{copied ? SHARE.copied : SHARE.copy}</button>
      </div>
      {!state.keyKept && <p className="tag notice">{SHARE.keyNotSaved} <code>{state.deleteKey}</code></p>}
      <button type="button" className="btn" onClick={remove}>{SHARE.remove}</button>
      {state.error && <p className="tag notice" role="alert">{state.error}</p>}
      <CompareForm slug={state.slug} navigate={navigate} />
    </div>
  );
}
