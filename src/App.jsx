import { useCallback, useState } from "react";
import Landing from "./Landing.jsx";
import CityPage from "./pages/CityPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import SharedCity from "./pages/SharedCity.jsx";
import Privacy from "./pages/Privacy.jsx";
import OwnCity from "./pages/OwnCity.jsx";
import OAuthCallback from "./pages/OAuthCallback.jsx";
import { useRoute } from "./useRoute.js";
import { OAUTH_CALLBACK_PATH } from "./core/netlify/config.js";
import sample from "./data/sample-city.json";

const SHARED_PREFIX = "/c/";

function HomeButton({ navigate, label }) {
  return (
    <div className="actions">
      <button type="button" className="btn primary" onClick={() => navigate("/")}>{label}</button>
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

  const sharedSlug = path.startsWith(SHARED_PREFIX) ? path.slice(SHARED_PREFIX.length) : null;
  if (sharedSlug) return <SharedCity slug={sharedSlug} navigate={navigate} />;
  if (path === "/privacy") return <Privacy navigate={navigate} />;
  if (path === "/") return <Landing navigate={navigate} onBuilt={built} />;
  if (path === "/sample") return <CityPage key="sample" summary={sample} actions={<HomeButton navigate={navigate} label="Build your own" />} />;
  if (path === OAUTH_CALLBACK_PATH) return <OAuthCallback />;
  if (path === "/city" && calendar) return <OwnCity calendar={calendar} setCalendar={setCalendar} navigate={navigate} />;
  if (path === "/city") return <NotFound navigate={navigate} message="Your city lives only in this tab. Drop your calendar again to rebuild it." />;
  return <NotFound navigate={navigate} message="This page doesn't exist." />;
}
