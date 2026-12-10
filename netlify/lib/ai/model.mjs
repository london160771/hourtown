import Anthropic from "@anthropic-ai/sdk";
import { AI_MODEL, AI_EFFORT, AI_TIMEOUT_MS, AI_MAX_RETRIES } from "../config.mjs";
import { InvalidAiOutput } from "./validate.mjs";

let client = null;

function sharedClient() {
  if (!client) client = new Anthropic({ timeout: AI_TIMEOUT_MS, maxRetries: AI_MAX_RETRIES });
  return client;
}

export async function askForJson({ system, message, schema, maxTokens }) {
  const response = await sharedClient().messages.create({
    model: AI_MODEL,
    max_tokens: maxTokens,
    system,
    messages: [{ role: "user", content: message }],
    output_config: { effort: AI_EFFORT, format: { type: "json_schema", schema } },
  });
  if (response.stop_reason !== "end_turn") throw new InvalidAiOutput(`stop_reason ${response.stop_reason}`);
  const text = response.content.filter((block) => block.type === "text").map((block) => block.text).join("");
  try {
    return JSON.parse(text);
  } catch {
    throw new InvalidAiOutput("not json");
  }
}
