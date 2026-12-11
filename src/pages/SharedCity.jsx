import { useEffect, useState } from "react";
import CityPage from "./CityPage.jsx";
import NotFound from "./NotFound.jsx";
import CompareForm from "../ui/CompareForm.jsx";
import { deleteCity, deleteKeyFor, forgetDeleteKey, loadCity } from "../services/cities.js";
import { useNoIndex } from "../useNoIndex.js";
import { LOADING_CITY, SAVE_ERROR_TEXT, SHARE, SHARED_TAG } from "../copy.js";

function messageFor(error) {
  return SAVE_ERROR_TEXT[error?.code] ?? SAVE_ERROR_TEXT.city_unavailable;
}

export default function SharedCity({ slug, navigate }) {
  useNoIndex();
  const [state, setState] = useState({ status: "loading", slug });
  const [deleteError, setDeleteError] = useState(null);
  const current = state.slug === slug ? state : { status: "loading", slug };

  useEffect(() => {
    let live = true;
    loadCity(slug).then(
      (summary) => live && setState({ status: "ready", slug, summary }),
      (error) => live && setState({ status: "error", slug, message: messageFor(error) }),
    );
    return () => {
      live = false;
    };
  }, [slug]);

  const deleteKey = deleteKeyFor(slug);
  const remove = async () => {
    try {
      await deleteCity(slug, deleteKey);
      forgetDeleteKey(slug);
      setState({ status: "error", slug, message: SHARE.removed });
    } catch (error) {
      setDeleteError(messageFor(error));
    }
  };

  if (current.status === "loading") return <NotFound navigate={navigate} message={LOADING_CITY} />;
  if (current.status === "error") return <NotFound navigate={navigate} message={current.message} />;
  return (
    <CityPage
      key={slug}
      summary={current.summary}
      actions={
        <>
          <p className="tag">{SHARED_TAG}</p>
          <div className="actions">
            <button type="button" className="btn primary" onClick={() => navigate("/")}>Build your own</button>
            {deleteKey && <button type="button" className="btn" onClick={remove}>{SHARE.remove}</button>}
          </div>
          {deleteError && <p className="tag notice" role="alert">{deleteError}</p>}
          <CompareForm slug={slug} navigate={navigate} />
        </>
      }
    />
  );
}
