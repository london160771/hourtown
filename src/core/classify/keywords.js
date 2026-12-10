export const RULE_ORDER = ["focus", "travel", "personal", "meeting"];

export const KEYWORDS = {
  focus: ["focus", "focus time", "deep work", "heads down", "no meetings", "do not book", "dnd", "writing", "study", "coding", "maker time", "build time", "research"],
  travel: ["flight", "fly", "travel", "trip", "hotel", "airport", "train", "vacation", "holiday", "holidays", "pto", "ooo", "out of office", "leave", "annual leave", "conference", "offsite", "off-site", "retreat", "visa"],
  personal: ["dentist", "doctor", "gp", "clinic", "hospital", "gym", "workout", "run", "running", "yoga", "pilates", "lunch", "dinner", "breakfast", "birthday", "haircut", "barber", "school", "pickup", "pick up", "drop off", "family", "kids", "therapy", "church", "mosque", "prayer", "appointment", "wedding", "date night", "groceries", "errand"],
  meeting: ["meeting", "meet", "sync", "standup", "stand-up", "stand up", "1:1", "1-1", "1on1", "one on one", "call", "review", "interview", "check-in", "check in", "checkin", "retro", "retrospective", "planning", "all-hands", "all hands", "town hall", "demo", "kickoff", "kick-off", "catch up", "catch-up", "catchup", "huddle", "workshop", "webinar", "zoom", "teams", "hangout", "google meet", "scrum", "grooming", "refinement", "onboarding", "training", "presentation", "pitch", "board", "sales", "client", "customer", "partner", "investor"],
};

export const UNCLEAR_DEFAULT = { timed: "meeting", multiDay: "travel", singleDay: "other" };
