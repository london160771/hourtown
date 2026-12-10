import { useCallback, useState } from "react";
import { readCalendar, summaryWithRules } from "../core/pipeline.js";
import { yearsWithEvents as parsedYears } from "../core/calendar/parse.js";
import { HourtownError } from "../core/errors.js";

const IDLE = { status: "empty", step: -1, error: null, years: [], year: null };
const STEP = { reading: 0, sorting: 1, building: 2 };

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function asError(cause) {
  if (cause instanceof HourtownError) return cause.toJSON();
  return { code: "unexpected", retryable: true, nextAction: "Try again", detail: String(cause) };
}

export function useCalendarUpload(onBuilt) {
  const [state, setState] = useState(IDLE);

  const build = useCallback(
    async (occurrences, year) => {
      try {
        setState((s) => ({ ...s, status: "sorting", step: STEP.sorting, year }));
        await nextFrame();
        const summary = summaryWithRules({ occurrences, year, createdAt: new Date().toISOString() });
        setState((s) => ({ ...s, status: "building", step: STEP.building }));
        await nextFrame();
        onBuilt({ summary, occurrences, years: parsedYears(occurrences) });
      } catch (cause) {
        setState((s) => ({ ...s, status: "error", error: asError(cause) }));
      }
    },
    [onBuilt],
  );

  const readFile = useCallback(
    async (file) => {
      setState({ ...IDLE, status: "parsing", step: STEP.reading });
      try {
        await nextFrame();
        const bytes = new Uint8Array(await file.arrayBuffer());
        const result = readCalendar(bytes);
        if (result.years.length === 0) throw new HourtownError("no_events_2026", { year: null });
        setState((s) => ({ ...s, years: result.years, year: result.defaultYear }));
        await build(result.occurrences, result.defaultYear);
      } catch (cause) {
        setState((s) => ({ ...s, status: "error", error: asError(cause) }));
      }
    },
    [build],
  );

  const reset = useCallback(() => setState(IDLE), []);

  return { state, readFile, reset };
}
