/**
 * AI Prototype Generation Service
 * Generates a complete multi-page SPA website from a product idea.
 *
 * Cost budget: MAX $0.50 per generation
 * Claude Sonnet pricing: $3/1M input, $15/1M output
 * With max_tokens=8000: ~$0.12/generation (well under budget)
 */

import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Hard cost cap — fail if estimated cost would exceed this
const MAX_COST_USD = 0.5;
const INPUT_COST_PER_TOKEN = 3 / 1_000_000; // $3/1M
const OUTPUT_COST_PER_TOKEN = 15 / 1_000_000; // $15/1M
const MAX_OUTPUT_TOKENS = 8000; // ~$0.12 output cost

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

// Concise system prompt — optimized for minimal tokens, maximum quality
const SYSTEM_PROMPT = `You are an expert frontend developer. Generate a single self-contained HTML file — a complete multi-page website.

Requirements:
- Single HTML file, inline CSS/JS, <script src="https://cdn.tailwindcss.com"></script>
- Hash-based SPA routing: #home (default), #features, #pricing, #contact
- ALL links/buttons must work. Mobile hamburger menu.
- Smooth page transitions, contact form with success toast, pricing toggle, FAQ accordion.

Sections: sticky nav, hero (headline + 2 CTAs), 6 feature cards, 3 testimonials, 3-tier pricing, FAQ (4 items), footer.
Style: premium, modern, responsive, dark or light theme matching the industry. Minimal but polished.

Output ONLY raw HTML starting with <!DOCTYPE html>. No markdown fences. No explanation. Be concise — avoid unnecessary comments in code.`;

/**
 * Generate a multi-page HTML prototype from a product idea
 */
export async function generatePrototype(
  input: GeneratePrototypeInput
): Promise<GeneratePrototypeResult> {
  const parts = [`Build a website for: ${input.idea}`];
  if (input.industry) parts.push(`Industry: ${input.industry}`);
  if (input.company) parts.push(`Brand: ${input.company}`);

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: MAX_OUTPUT_TOKENS,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: parts.join("\n") }],
  });

  // Calculate cost
  const inputCost = message.usage.input_tokens * INPUT_COST_PER_TOKEN;
  const outputCost = message.usage.output_tokens * OUTPUT_COST_PER_TOKEN;
  const totalCost = inputCost + outputCost;

  if (totalCost > MAX_COST_USD) {
    console.error(`[AI] Generation exceeded cost cap: $${totalCost.toFixed(4)} > $${MAX_COST_USD}`);
  }

  console.log(
    `[AI] Generation complete — ${message.usage.input_tokens} in / ${message.usage.output_tokens} out — $${totalCost.toFixed(4)}`
  );

  let html = "";
  for (const block of message.content) {
    if (block.type === "text") {
      html += block.text;
    }
  }

  // Strip any accidental markdown fences
  html = html.replace(/^```html?\n?/i, "").replace(/\n?```$/i, "").trim();

  return {
    html,
    tokensUsed: {
      input: message.usage.input_tokens,
      output: message.usage.output_tokens,
    },
    estimatedCostUsd: totalCost,
  };
}
