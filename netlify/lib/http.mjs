import { ERRORS } from "../../src/core/errors.js";

const NO_STORE = { "cache-control": "no-store" };

export function json(body, status = 200) {
  return Response.json(body, { status, headers: NO_STORE });
}

export function errorBody(code, extra = {}) {
  return { code, retryable: ERRORS[code]?.retryable ?? false, nextAction: ERRORS[code]?.nextAction ?? "None", ...extra };
}

export function errorResponse(code, status, extra) {
  return json({ error: errorBody(code, extra) }, status);
}

export class RequestError extends Error {
  constructor(status, reason) {
    super(reason);
    this.status = status;
    this.reason = reason;
  }
}

export async function readJson(req, maxBytes) {
  if (req.method !== "POST") throw new RequestError(405, "method_not_allowed");
  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > maxBytes) throw new RequestError(413, "body_too_large");
  const text = await req.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) throw new RequestError(413, "body_too_large");
  try {
    return JSON.parse(text);
  } catch {
    throw new RequestError(400, "invalid_json");
  }
}

export function badRequest(error) {
  return errorResponse("bad_request", error.status, { reason: error.reason });
}
