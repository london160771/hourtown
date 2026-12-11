import { MONTHS_SHORT } from "../core/months.js";
import { statsThrough, headlineInsight } from "../core/summary/selectors.js";
import { displayHours } from "../core/format.js";
import { CITY_SUB, SAMPLE_TAG, RULES_TAG, AI_TAG, REPORT_FALLBACK_TAG, NOTICE_TEXT } from "../copy.js";

function tagFor(summary) {
  if (summary.sample) return SAMPLE_TAG;
  return summary.sortedBy === "ai" ? AI_TAG : RULES_TAG;
}

function insightText(insight) {
  if (!insight) return "No meetings in this year yet.";
  const base = `Your busiest meeting month was ${insight.monthName} (${displayHours(insight.meetingHours)} h).`;
  return insight.deploys === null ? base : `${base} You shipped ${insight.deploys} deploys that month.`;
}

export default function TitleCard({ summary, month, view, onView, actions, notice, tools }) {
  const stats = statsThrough(summary, month);
  return (
    <header className="top pan">
      <div className="hd">
        <h1>Hourtown</h1>
        <div className="views" role="group" aria-label="View">
          <button type="button" aria-pressed={view === "city"} onClick={() => onView("city")} disabled={!onView}>
            City
          </button>
          <button type="button" aria-pressed={view === "list"} onClick={() => onView?.("list")}>
            List
          </button>
        </div>
      </div>
      <p className="sub">{`Your ${summary.year}, built from your calendar. ${CITY_SUB}`}</p>
      <div className="stats" aria-live="polite">
        <span className="st">Through {MONTHS_SHORT[month]}</span>
        <span className="st"><b>{displayHours(stats.meetingHours)}</b> h meetings</span>
        <span className="st"><b>{displayHours(stats.focusHours)}</b> h focus</span>
        {stats.deploys !== null && <span className="st t"><b>{stats.deploys}</b> deploys</span>}
      </div>
      <p className="ins">{insightText(headlineInsight(summary))}</p>
      {summary.report && <p className="report">{summary.report}</p>}
      {summary.report && !summary.sample && summary.reportBy !== "ai" && <p className="tag report-tag">{REPORT_FALLBACK_TAG}</p>}
      {notice && <p className="tag notice" role="status">{NOTICE_TEXT[notice]}</p>}
      <p className={summary.sample ? "tag sample" : "tag"}>{tagFor(summary)}</p>
      {tools}
      {actions}
    </header>
  );
}
