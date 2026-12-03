import Anthropic from "@anthropic-ai/sdk";
import { mockResponse } from "./mockResponses.js";

const model = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";

// Demo mode: set MOCK_AI=1 (or leave ANTHROPIC_API_KEY unset) to get canned
// agent output without calling the API. Useful for trying the app out.
export function isMockMode() {
  return (
    process.env.MOCK_AI === "1" ||
    !process.env.ANTHROPIC_API_KEY ||
    process.env.ANTHROPIC_API_KEY === "your_api_key_here"
  );
}

let client;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return client;
}

function extractJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : text;
  return JSON.parse(candidate.trim());
}

export async function callClaudeJSON(systemPrompt, userPrompt, context = {}) {
  if (isMockMode()) {
    await new Promise((r) => setTimeout(r, 400));
    return mockResponse(context.agent, context.input);
  }

  const response = await getClient().messages.create({
    model,
    max_tokens: 8192,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

  try {
    return extractJson(text);
  } catch (err) {
    throw new Error(
      `Could not parse JSON from Claude response: ${err.message}\n---\n${text}`
    );
  }
}
