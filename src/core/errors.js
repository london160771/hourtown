export const ERRORS = {
  file_too_large: { retryable: false, nextAction: "Export a single calendar" },
  not_a_calendar: { retryable: false, nextAction: "Show how-to-export help" },
  no_events_2026: { retryable: false, nextAction: "Try another calendar or see the sample" },
  ai_unavailable: { retryable: true, nextAction: "Rule-based fallback used automatically" },
  invalid_summary: { retryable: false, nextAction: "Couldn't save" },
  save_failed: { retryable: true, nextAction: "Retry" },
  city_not_found: { retryable: false, nextAction: "Build your own" },
  netlify_auth_failed: { retryable: true, nextAction: "Retry connect" },
  forbidden: { retryable: false, nextAction: "None" },
  rate_limited: { retryable: true, nextAction: "Wait a minute" },
  city_unavailable: { retryable: true, nextAction: "Try again in a minute" },
  bad_request: { retryable: false, nextAction: "Fix the request" },
  postcard_failed: { retryable: true, nextAction: "Try again" },
};

export class HourtownError extends Error {
  constructor(code, detail = {}) {
    super(code);
    this.name = "HourtownError";
    this.code = code;
    this.retryable = ERRORS[code].retryable;
    this.nextAction = ERRORS[code].nextAction;
    this.detail = detail;
  }

  toJSON() {
    return { code: this.code, retryable: this.retryable, nextAction: this.nextAction, ...this.detail };
  }
}
