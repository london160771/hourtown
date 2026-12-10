export const TAGLINE = "Your year in time, built as a tiny city you can explore.";
export const FLOW = ["Drop your calendar", "Your city builds", "Tap a tower", "See the real hours", "Share your city"];
export const PRIVACY_LINE = "Your calendar is read in your browser and never stored.";
export const CITY_SUB = "Meetings are towers, focus time is parks, cancelled meetings are ruins, time away is a beach, shipped sites glow teal.";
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
