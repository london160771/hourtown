import { useCallback, useState } from "react";
import Landing from "./Landing.jsx";
import CityPage from "./pages/CityPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import SharedCity from "./pages/SharedCity.jsx";
import Privacy from "./pages/Privacy.jsx";
import YearSelect from "./ui/YearSelect.jsx";
import SharePanel from "./ui/SharePanel.jsx";
import { useRoute } from "./useRoute.js";
import { buildCity } from "./services/buildCity.js";
import sample from "./data/sample-city.json";

const SHARED_PREFIX = "/c/";

function HomeButton({ navigate, label, children }) {
  return (
    <div className="actions">
      <button type="button" className="btn primary" onClick={() => navigate("/")}>{label}</button>
      {children}
    </div>
  );
}

export default function App() {
  const { path, navigate } = useRoute();
  const [calendar, setCalendar] = useState(null);
  const built = useCallback(
    (next) => {
      setCalendar(next);
      navigate("/city");
    },
    [navigate],
  );
  const changeYear = useCallback(
    async (year) => {
      const city = await buildCity(calendar.occurrences, year);
      setCalendar((current) => ({ ...current, ...city }));
    },
    [calendar],
  );

  const sharedSlug = path.startsWith(SHARED_PREFIX) ? path.slice(SHARED_PREFIX.length) : null;
  if (sharedSlug) return <SharedCity slug={sharedSlug} navigate={navigate} />;
  if (path === "/privacy") return <Privacy navigate={navigate} />;
  if (path === "/") return <Landing navigate={navigate} onBuilt={built} />;
  if (path === "/sample") return <CityPage key="sample" summary={sample} actions={<HomeButton navigate={navigate} label="Build your own" />} />;
  if (path === "/city" && calendar) {
    const { summary, years, notice } = calendar;
    return (
      <CityPage
        key={summary.createdAt}
        summary={summary}
        notice={notice}
        actions={
          <>
            <HomeButton navigate={navigate} label="Start over">
              <YearSelect years={years} year={summary.year} onYear={changeYear} />
            </HomeButton>
            <SharePanel key={summary.createdAt} summary={summary} />
          </>
        }
      />
    );
  }
  if (path === "/city") return <NotFound navigate={navigate} message="Your city lives only in this tab. Drop your calendar again to rebuild it." />;
  return <NotFound navigate={navigate} message="This page doesn't exist." />;
}
