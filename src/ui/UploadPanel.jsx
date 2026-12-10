import { useRef, useState } from "react";
import { useCalendarUpload } from "./useCalendarUpload.js";
import ExportHelp from "./ExportHelp.jsx";
import { STEPS, DROP_PROMPT, PICK_FILE, ERROR_TEXT, UNKNOWN_ERROR, PRIVACY_LINE, PRIVACY_LINK } from "../copy.js";

const ACCEPT = ".ics,.zip,text/calendar,application/zip";

function ErrorBox({ error, onSample }) {
  return (
    <div className="error" role="alert">
      <p>{ERROR_TEXT[error.code] || UNKNOWN_ERROR}</p>
      {error.code === "no_events_2026" && (
        <button type="button" className="btn" onClick={onSample}>See a sample city</button>
      )}
    </div>
  );
}

export default function UploadPanel({ onBuilt, onSample, onClose }) {
  const input = useRef();
  const [dragging, setDragging] = useState(false);
  const { state, readFile } = useCalendarUpload(onBuilt);
  const [helpOpen, setHelpOpen] = useState(false);
  const busy = ["parsing", "sorting", "building"].includes(state.status);
  const showHelp = helpOpen || state.error?.code === "not_a_calendar";

  const take = (files) => {
    if (files && files[0]) readFile(files[0]);
  };

  return (
    <section className="upload pan" aria-labelledby="upload-title">
      <div className="hd">
        <h2 id="upload-title">Build my city</h2>
        <button type="button" className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <label
        className={dragging ? "drop over" : "drop"}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          take(e.dataTransfer.files);
        }}
      >
        <span>{DROP_PROMPT}</span>
        <span className="btn primary">{PICK_FILE}</span>
        <input ref={input} type="file" accept={ACCEPT} disabled={busy} onChange={(e) => take(e.target.files)} />
      </label>
      {state.step >= 0 && state.status !== "error" && (
        <ol className="steps" aria-live="polite">
          {STEPS.map((name, i) => (
            <li key={name} className={i < state.step ? "done" : i === state.step ? "now" : undefined}>{name}</li>
          ))}
        </ol>
      )}
      {state.error && <ErrorBox error={state.error} onSample={onSample} />}
      <ExportHelp open={showHelp} onToggle={() => setHelpOpen((v) => !v)} />
      <p className="privacy">{PRIVACY_LINE} <a href="/privacy">{PRIVACY_LINK}</a></p>
    </section>
  );
}
