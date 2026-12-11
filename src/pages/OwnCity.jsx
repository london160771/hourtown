import { useCallback, useState } from "react";
import CityPage from "./CityPage.jsx";
import YearSelect from "../ui/YearSelect.jsx";
import SharePanel from "../ui/SharePanel.jsx";
import ConnectNetlify from "../ui/ConnectNetlify.jsx";
import { useNetlifyDistrict } from "../ui/useNetlifyDistrict.js";
import { buildCity } from "../services/buildCity.js";
import { withDistrict } from "../core/netlify/district.js";

export default function OwnCity({ calendar, setCalendar, navigate }) {
  const { summary, years, notice } = calendar;
  const [includeDistrict, setIncludeDistrict] = useState(true);
  const placeDistrict = useCallback((district) => setCalendar((current) => ({ ...current, summary: withDistrict(current.summary, district) })), [setCalendar]);
  const netlify = useNetlifyDistrict(placeDistrict);

  const changeYear = async (year) => {
    const city = await buildCity(calendar.occurrences, year);
    setCalendar((current) => ({ ...current, ...city }));
    await netlify.refresh(year);
  };

  const shared = includeDistrict ? summary : withDistrict(summary, null);

  return (
    <CityPage
      key={summary.createdAt}
      summary={summary}
      notice={notice}
      canConnect
      actions={
        <>
          <div className="actions">
            <button type="button" className="btn primary" onClick={() => navigate("/")}>Start over</button>
            <YearSelect years={years} year={summary.year} onYear={changeYear} />
          </div>
          <ConnectNetlify status={netlify.status} error={netlify.error} onConnect={() => netlify.connect(summary.year)} onToken={(token) => netlify.connectWithToken(token, summary.year)} />
          <SharePanel key={summary.createdAt} summary={shared} includeDistrict={summary.netlify ? includeDistrict : null} onIncludeDistrict={setIncludeDistrict} navigate={navigate} />
        </>
      }
    />
  );
}
