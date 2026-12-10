import { EXPORT_HELP } from "../copy.js";

export default function ExportHelp({ open, onToggle }) {
  return (
    <div className="help">
      <button type="button" className="link" aria-expanded={open} onClick={onToggle}>
        How to export your calendar
      </button>
      {open && (
        <ul>
          {EXPORT_HELP.map((item) => (
            <li key={item.app}>
              <b>{item.app}:</b> {item.steps}{" "}
              <a href={item.href} target="_blank" rel="noreferrer">Official help</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
