import { monthRows } from "../core/summary/selectors.js";
import { displayHours } from "../core/format.js";
import { NO_GL } from "../copy.js";

export default function ListView({ summary, noWebGL }) {
  const rows = monthRows(summary);
  const showDeploys = summary.netlify !== null;
  return (
    <section className="list pan" aria-label="Year as a table" tabIndex={0}>
      <h2>Your year, month by month</h2>
      {noWebGL && <p className="nogl">{NO_GL}</p>}
      <table>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Meetings (h)</th>
            <th scope="col">Focus (h)</th>
            <th scope="col">Cancelled</th>
            <th scope="col">Away (days)</th>
            {showDeploys && <th scope="col">Deploys</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.monthName}</th>
              <td>{displayHours(row.meetingHours)}</td>
              <td>{displayHours(row.focusHours)}</td>
              <td>{row.cancelled}</td>
              <td>{row.travelDays}</td>
              {showDeploys && <td>{row.deploys}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
