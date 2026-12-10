import { useCallback, useEffect, useRef, useState } from "react";
import { PLAY } from "../city/sceneConfig.js";

const LAST_MONTH = 11;

export function useYearPlayer({ autoBuild }) {
  const [month, setMonthState] = useState(autoBuild ? 0 : LAST_MONTH);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(null);

  const stop = useCallback(() => {
    clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
  }, []);

  const play = useCallback(
    (from) => {
      clearInterval(timer.current);
      let current = from;
      setMonthState(current);
      setPlaying(true);
      timer.current = setInterval(() => {
        if (current >= LAST_MONTH) {
          clearInterval(timer.current);
          timer.current = null;
          setPlaying(false);
          return;
        }
        current += 1;
        setMonthState(current);
      }, PLAY.stepMs);
    },
    [],
  );

  const setMonth = useCallback(
    (value) => {
      stop();
      setMonthState(value);
    },
    [stop],
  );

  const toggle = useCallback(() => {
    if (timer.current) stop();
    else play(month >= LAST_MONTH ? 0 : month + 1);
  }, [month, play, stop]);

  useEffect(() => {
    if (!autoBuild) return undefined;
    const start = setTimeout(() => play(1), PLAY.startDelayMs);
    return () => {
      clearTimeout(start);
      clearInterval(timer.current);
    };
  }, [autoBuild, play]);

  return { month, playing, setMonth, toggle };
}
