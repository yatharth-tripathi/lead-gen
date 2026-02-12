/**
 * AI Prototype Generation Service
 * Generates a complete single-page website from a product idea.
 *
 * Cost budget: MAX $0.05 per generation
 * Claude Sonnet pricing: $3/1M input, $15/1M output
 * With max_tokens=3000: ~$0.045/generation (under budget)
 */

import Anthropic from "@anthropic-ai/sdk";

// Hard cost cap
const MAX_COST_USD = 0.05;
const INPUT_COST_PER_TOKEN = 3 / 1_000_000;
const OUTPUT_COST_PER_TOKEN = 15 / 1_000_000;
const MAX_OUTPUT_TOKENS = 3000;

interface GeneratePrototypeInput {
  idea: string;
  industry?: string;
  company?: string;
  name?: string;
}

interface GeneratePrototypeResult {
  html: string;
  tokensUsed: { input: number; output: number };
  estimatedCostUsd: number;
}

// Concise system prompt — optimized for low token output
const SYSTEM_PROMPT = `You are an expert frontend developer. Generate a SINGLE self-contained HTML file for a landing page.

Rules:
- Single HTML file with <script src="https://cdn.tailwindcss.com"></script>
- Inline minimal JS. NO comments in code. Extremely concise.
- Responsive. Mobile hamburger menu via JS.
- Sections: nav, hero with CTA, 3 features, 3-tier pricing, footer.
- Style: modern, clean, professional. Match industry theme.
- Output ONLY raw HTML starting with <!DOCTYPE html>. No markdown. No explanation.
- CRITICAL: Keep output under 2800 tokens. Be as concise as possible.`;

/**
 * Generate a multi-page HTML prototype from a product idea
 */
export async function generatePrototype(
  input: GeneratePrototypeInput
): Promise<GeneratePrototypeResult> {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  const parts = [`Build a website for: ${input.idea}`];
  if (input.industry) parts.push(`Industry: ${input.industry}`);
  if (input.company) parts.push(`Brand: ${input.company}`);

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: MAX_OUTPUT_TOKENS,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: parts.join("\n") }],
  });

  const inputCost = message.usage.input_tokens * INPUT_COST_PER_TOKEN;
  const outputCost = message.usage.output_tokens * OUTPUT_COST_PER_TOKEN;
  const totalCost = inputCost + outputCost;

  if (totalCost > MAX_COST_USD) {
    console.error(`[AI] Cost exceeded cap: $${totalCost.toFixed(4)} > $${MAX_COST_USD}`);
  }

  console.log(
    `[AI] Done — ${message.usage.input_tokens}in/${message.usage.output_tokens}out — $${totalCost.toFixed(4)}`
  );

  let html = "";
  for (const block of message.content) {
    if (block.type === "text") html += block.text;
  }

  html = html.replace(/^```html?\n?/i, "").replace(/\n?```$/i, "").trim();

  return {
    html,
    tokensUsed: { input: message.usage.input_tokens, output: message.usage.output_tokens },
    estimatedCostUsd: totalCost,
  };
}
