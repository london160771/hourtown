export const TAGLINE = "Your year in time, built as a tiny city you can explore.";
export const FLOW = ["Drop your calendar", "Your city builds", "Tap a tower", "See the real hours", "Share your city"];
export const PRIVACY_LINE = "Your calendar is read in your browser and never stored.";
export const CITY_SUB = "Meetings are towers, other plans are houses, focus time is parks, cancelled meetings are ruins, time away is a beach, shipped sites glow teal.";
export const SAMPLE_TAG = "Sample city — made-up data";
export const RULES_TAG = "Sorted with simple rules";
export const AI_TAG = "Sorted by AI";
export const REPORT_FALLBACK_TAG = "Short report (AI unavailable)";
export const NOTICE_TEXT = { rate_limited: "Too many tries — wait a minute, then build again for AI sorting." };
export const HINT = "Drag to move · scroll or pinch to zoom · tap a building";
export const NO_GL = "Your browser can't show the 3D city, so here is the same year as a table.";
export const CANVAS_LABEL = "3D city of the year. Use the List view for the same data as a table.";
export const STEPS = ["Reading", "Sorting", "Building"];
export const DROP_PROMPT = "Drop your .ics or Google .zip export here";
export const PICK_FILE = "Choose a file";

export const ERROR_TEXT = {
  file_too_large: "That file is over 15 MB. Try exporting a single calendar.",
  not_a_calendar: "That doesn't look like a calendar export. Use an .ics file or a Google Calendar .zip.",
  no_events_2026: "There are no events in that year of this calendar.",
};
export const UNKNOWN_ERROR = "Something went wrong while reading the file.";

export const EXPORT_HELP = [
  { app: "Google Calendar", steps: "Settings → Import & export → Export. You get a .zip; drop it here as it is.", href: "https://support.google.com/calendar/answer/37111" },
  { app: "Apple Calendar", steps: "On a Mac: select a calendar, then File → Export → Export….", href: "https://support.apple.com/guide/calendar/import-or-export-calendars-icl1023/mac" },
  { app: "Outlook", steps: "Outlook on the web: Settings → Calendar → Shared calendars → Publish a calendar, then download the ICS link.", href: "https://support.microsoft.com/en-us/office/share-your-calendar-in-outlook-on-the-web-7ecef8ae-139c-40d9-bae2-a23977ee58d5" },
];

export const SHARE = {
  button: "Share my city",
  saving: "Saving…",
  note: "Shared cities show the totals and building names, never your calendar. Check names in List view first.",
  copy: "Copy link",
  copied: "Copied",
  remove: "Delete this city",
  removed: "Your shared city was deleted.",
  keyNotSaved: "This browser can't keep your delete key. Keep it somewhere safe:",
  linkLabel: "Link to your city",
};
export const SHARED_TAG = "A shared city — read only";
export const LOADING_CITY = "Opening the city…";
export const SAVE_ERROR_TEXT = {
  invalid_summary: "This city can't be shared.",
  save_failed: "Couldn't save right now. Try again in a minute.",
  rate_limited: "Too many tries — wait a minute.",
  forbidden: "Only the person who shared this city can delete it.",
  city_not_found: "This city doesn't exist or was deleted.",
  city_unavailable: "Couldn't open this city right now. Try again in a minute.",
};
export const PRIVACY_LINK = "How privacy works";

export const PRIVACY_PAGE = {
  title: "Privacy",
  intro: "Hourtown is built so your calendar stays yours. In plain words:",
  points: [
    { head: "Your calendar stays in your browser", body: "The file you drop is read on your device. The file itself, event times, attendees, locations and descriptions are never sent anywhere." },
    { head: "Only short titles go to AI", body: "To sort events, up to 80 event titles (each cut to 80 characters) are sent to an AI model through Netlify AI Gateway. Hourtown doesn't store them. If AI is unavailable, simple rules sort them in your browser instead." },
    { head: "Only totals go to the report", body: "The Mayor's report gets totals only, like hours of meetings and the busiest month. The app fills in every number itself." },
    { head: "Nothing is saved unless you share", body: "Pressing Share saves only the city summary: monthly totals, up to 40 building names and types, and the report. No calendar data is saved." },
    { head: "Shared links are unlisted", body: "Each link is random, hidden from search engines and not listed anywhere. Anyone who has the link can open it." },
    { head: "You can delete it", body: "The browser you shared from keeps a delete key. Press Delete this city and it is removed straight away." },
    { head: "Netlify is optional and read-only", body: "If you connect Netlify, your browser reads your sites and production deploys straight from Netlify. The token stays in this tab, is never sent to Hourtown's server and is forgotten when you reload. A shared city includes site names and deploy counts only if you leave that box ticked." },
    { head: "No account, no tracking", body: "There are no accounts and no analytics. Your browser keeps only the delete keys of the cities you shared." },
  ],
};

export const NETLIFY_TEXT = {
  connect: "Connect Netlify",
  connecting: "Counting your deploys…",
  connected: "Netlify district from your production deploys.",
  why: "Read-only. Your Netlify token stays in this tab and is forgotten when you reload.",
  tokenToggle: "Or paste a personal access token",
  tokenLabel: "Netlify personal access token",
  tokenUse: "Use token",
  includeInShare: "Include my Netlify district when sharing",
  callback: "Connecting Netlify… you can close this window.",
  failed: {
    not_configured: "Netlify sign-in isn't set up on this site yet. Paste a personal access token instead.",
    popup_blocked: "Your browser blocked the sign-in window. Allow pop-ups, or paste a personal access token.",
    closed: "The sign-in window was closed before connecting.",
    denied: "Netlify didn't connect. Try again.",
    default: "Couldn't read your Netlify deploys. Try again.",
  },
};

export const DISTRICT_LABEL = { connected: "Netlify district", connect: "Connect Netlify", none: "No Netlify district" };

export const TOUR_TEXT = { button: "Tour the year", stop: "Stop the tour", monthKicker: "Month", finaleKicker: "The year in one breath" };
export const POSTCARD_TEXT = {
  button: "Postcard PNG",
  making: "Making…",
  failed: "Couldn't make the postcard. Try again.",
  sourceTag: { sample: SAMPLE_TAG, ai: AI_TAG, rules: RULES_TAG },
};
export const COMPARE_TEXT = {
  open: "Compare with another city",
  label: "Paste a shared city link",
  placeholder: "https://…/c/…",
  go: "Compare",
  badLink: "That isn't a shared Hourtown link. It looks like …/c/ followed by 12 letters and numbers.",
  sameCity: "That's this same city. Paste a different link.",
  title: "Two cities, one year",
  left: "City A",
  right: "City B",
  missing: "This city couldn't be opened.",
  noWebGL: "Your browser can't show the 3D cities, so here are their totals.",
  swap: "Swap sides",
};
