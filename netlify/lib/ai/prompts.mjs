import { CATEGORIES } from "../../../src/core/config.js";
import { REPORT_PLACEHOLDERS } from "../../../src/core/report/template.js";
import { MAX_LABEL_CHARS, MAX_REPORT_WORDS, REPORT_TARGET_WORDS } from "../config.mjs";

export const CLASSIFY_SYSTEM = `You sort calendar event titles for Hourtown, a year-in-review app that turns a calendar into a tiny city.
For every title you get, return its category and a short safe label.
Categories: meeting (calls, syncs, 1:1s, interviews, reviews, any time with other people for work), focus (solo work blocks, deep work, writing, study), travel (trips, flights, holidays, time off, conferences away), personal (health, family, errands, exercise, meals, social plans), other (anything else).
The label is at most ${MAX_LABEL_CHARS} characters, in the title's language, sentence case, and describes the kind of event. Never include a person's name, email, company name, phone number or address in a label: "1:1 with Sam" becomes "1:1 check-in", "Lunch with Ada" becomes "Lunch".
Return one item per input title, with the title copied exactly.`;

export const CLASSIFY_SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          category: { type: "string", enum: CATEGORIES },
          label: { type: "string" },
        },
        required: ["title", "category", "label"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
};

export const REPORT_SYSTEM = `You are the cheerful mayor of Hourtown, a tiny city built from one person's calendar year. Meetings are towers, focus time is parks, cancelled meetings are ruins, time away is beaches, and shipped websites glow in the Netlify district.
Write the mayor's year-end report as a template of about ${REPORT_TARGET_WORDS} words (never more than ${MAX_REPORT_WORDS}), warm and specific, in plain English, second person.
You never write numbers or digits yourself. Wherever a number or month belongs, write a placeholder in curly braces. Allowed placeholders: ${REPORT_PLACEHOLDERS.map((p) => `{${p}}`).join(", ")}. Use only those. Do not mention deploys or the Netlify district if deploys is 0.`;

export const REPORT_SCHEMA = {
  type: "object",
  properties: { template: { type: "string" } },
  required: ["template"],
  additionalProperties: false,
};

export function classifyMessage(titles) {
  return `Titles (JSON array):\n${JSON.stringify(titles)}`;
}

function withoutMonthNames(stats) {
  return Object.fromEntries(Object.entries(stats).map(([key, value]) => [key, typeof value === "string" ? `{${key}}` : value]));
}

export function reportMessage(stats) {
  return `This year's numbers, for your understanding only (write placeholders, never these values):\n${JSON.stringify(withoutMonthNames(stats))}`;
}
