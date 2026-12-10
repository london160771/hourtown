import { useCallback, useRef, useState } from "react";
import { loadDistrict } from "../services/netlifyApi.js";
import { connectWithPopup } from "../services/netlifyAuth.js";

export function useNetlifyDistrict(onDistrict) {
  const token = useRef(null);
  const [state, setState] = useState({ status: "idle", error: null });

  const load = useCallback(
    async (year) => {
      setState({ status: "connecting", error: null });
      try {
        onDistrict(await loadDistrict(token.current, year));
        setState({ status: "connected", error: null });
      } catch (error) {
        token.current = null;
        setState({ status: "idle", error });
      }
    },
    [onDistrict],
  );

  const connect = useCallback(
    async (year) => {
      setState({ status: "connecting", error: null });
      try {
        token.current = await connectWithPopup();
      } catch (error) {
        setState({ status: "idle", error });
        return;
      }
      await load(year);
    },
    [load],
  );

  const connectWithToken = useCallback(
    (value, year) => {
      token.current = value;
      return load(year);
    },
    [load],
  );

  const refresh = useCallback((year) => (token.current ? load(year) : null), [load]);

  return { ...state, connect, connectWithToken, refresh };
}
