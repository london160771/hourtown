import { useState } from "react";
import { slugFromLink } from "../core/share/slug.js";
import { COMPARE_TEXT } from "../copy.js";

export default function CompareForm({ slug, navigate }) {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");
  const [error, setError] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const other = slugFromLink(link);
    if (!other) return setError(COMPARE_TEXT.badLink);
    if (other === slug) return setError(COMPARE_TEXT.sameCity);
    return navigate(`/compare/${slug}/${other}`);
  };

  if (!open) {
    return (
      <button type="button" className="link-button" onClick={() => setOpen(true)}>
        {COMPARE_TEXT.open}
      </button>
    );
  }

  return (
    <form className="share compare-form" onSubmit={submit}>
      <label className="tag" htmlFor="compare-link">{COMPARE_TEXT.label}</label>
      <div className="share-row">
        <input id="compare-link" className="share-link" value={link} placeholder={COMPARE_TEXT.placeholder} onChange={(e) => setLink(e.target.value)} autoComplete="off" />
        <button type="submit" className="btn primary">{COMPARE_TEXT.go}</button>
      </div>
      {error && <p className="tag notice" role="alert">{error}</p>}
    </form>
  );
}
