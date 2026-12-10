import { unzipSync, strFromU8 } from "fflate";
import { MAX_FILE_BYTES } from "../config.js";
import { HourtownError } from "../errors.js";

const ZIP_MAGIC = [0x50, 0x4b, 0x03, 0x04];
const CALENDAR_MARKER = "BEGIN:VCALENDAR";

function isZip(bytes) {
  return ZIP_MAGIC.every((value, index) => bytes[index] === value);
}

function calendarTextsFromZip(bytes) {
  let entries;
  try {
    entries = unzipSync(bytes, { filter: (file) => file.name.toLowerCase().endsWith(".ics") });
  } catch (cause) {
    throw new HourtownError("not_a_calendar", { reason: "unreadable_zip", cause: String(cause) });
  }
  return Object.keys(entries)
    .sort()
    .map((name) => strFromU8(entries[name]));
}

export function readCalendarBytes(bytes) {
  if (bytes.byteLength > MAX_FILE_BYTES) {
    throw new HourtownError("file_too_large", { bytes: bytes.byteLength });
  }
  const texts = isZip(bytes) ? calendarTextsFromZip(bytes) : [strFromU8(bytes)];
  const calendars = texts.filter((text) => text.includes(CALENDAR_MARKER));
  if (calendars.length === 0) {
    throw new HourtownError("not_a_calendar");
  }
  return calendars;
}
