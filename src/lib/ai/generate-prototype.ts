/**
 * AI Prototype Generation Service
 * Uses Claude API with token-optimized prompts to generate HTML prototypes
 */

import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface GeneratePrototypeInput {
  idea: string;
  industry?: string;
  company?: string;
  name?: string;
}

interface GeneratePrototypeResult {
  html: string;
  tokensUsed: { input: number; output: number };
}

const SYSTEM_PROMPT = `You are a UI prototype generator. Output ONLY a single self-contained HTML file with inline CSS and JS. No explanations, no markdown fences, just raw HTML starting with <!DOCTYPE html>.

Rules:
- Modern, polished UI with Tailwind CDN (<script src="https://cdn.tailwindcss.com"></script>)
- Mobile-responsive design
- Use realistic placeholder data relevant to the described product
- Include: hero section, key features (3-4), pricing/CTA section, navigation bar
- Dark or light theme based on industry conventions
- Use Lucide icons CDN for icons
- Keep it to ONE file, no external dependencies beyond CDN links
- Aim for a convincing, professional landing page prototype`;

/**
 * Generate an HTML prototype from a product idea description
 * Optimized for minimal token usage while maximizing output quality
 */
export async function generatePrototype(
  input: GeneratePrototypeInput
): Promise<GeneratePrototypeResult> {
  // Build a concise user prompt to minimize input tokens
  const parts = [`Build a landing page prototype for: ${input.idea}`];
  if (input.industry) parts.push(`Industry: ${input.industry}`);
  if (input.company) parts.push(`Company: ${input.company}`);

  const userPrompt = parts.join("\n");

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 16000,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userPrompt }],
  });

  // Extract text content
  let html = "";
  for (const block of message.content) {
    if (block.type === "text") {
      html += block.text;
    }
  }

  // Clean up: strip any markdown fences if model wrapped the output
  html = html.replace(/^```html?\n?/i, "").replace(/\n?```$/i, "").trim();

  return {
    html,
    tokensUsed: {
      input: message.usage.input_tokens,
      output: message.usage.output_tokens,
    },
  };
}
