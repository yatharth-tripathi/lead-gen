/**
 * Prototype Generation API Route
 * POST /api/generate — Generate AI prototype for a lead
 *
 * This is called from the preview page after lead creation.
 * Public endpoint (no auth) but secured via rate limiting + lead validation.
 */

import { NextRequest } from "next/server";
import { generatePrototype } from "@/lib/ai/generate-prototype";
import { getLeadById, updateLead, addLeadActivity } from "@/lib/db/leads";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  checkRateLimit,
  validateUuid,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";
import { AppError } from "@/lib/api/errors";
import { sendPrototypeReadyEmail } from "@/lib/email/send";
import { z } from "zod";

// Allow long-running generation on Vercel
export const maxDuration = 300;

const generateSchema = z.object({
  leadId: z.string().min(1, "Lead ID is required"),
});

export const POST = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Strict rate limit: 3 generations per minute per IP
  await checkRateLimit(req, { maxRequests: 3, windowMs: 60 * 1000 });

  const body = await req.json();
  const { leadId } = generateSchema.parse(body);
  validateUuid(leadId);

  const lead = await getLeadById(leadId);

  // Only generate for leads that haven't been generated yet
  const meta = (lead.metadata || {}) as Record<string, unknown>;
  if (meta.generation_status === "generating") {
    throw new AppError(409, "Prototype is already being generated", "ALREADY_GENERATING");
  }
  if (lead.prototype_url && meta.generation_status === "completed") {
    throw new AppError(409, "Prototype already exists", "ALREADY_GENERATED");
  }

  // Mark as generating
  await updateLead(leadId, {
    metadata: {
      ...meta,
      generation_status: "generating",
      generation_started_at: new Date().toISOString(),
    },
  });

  try {
    const result = await generatePrototype({
      idea: lead.idea,
      industry: lead.industry || undefined,
      company: lead.company || undefined,
      name: lead.name,
    });

    // Store HTML in dedicated column, set prototype_url to render endpoint
    const renderUrl = `/api/prototype/${leadId}/render`;

    await updateLead(leadId, {
      prototype_html: result.html,
      prototype_url: renderUrl,
      status: "prototype_sent",
      metadata: {
        ...meta,
        generation_status: "completed",
        generation_completed_at: new Date().toISOString(),
        tokens_used: result.tokensUsed,
      },
    });

    // Log activity
    await addLeadActivity(
      leadId,
      "prototype_generated",
      `AI prototype generated (${result.tokensUsed.input + result.tokensUsed.output} tokens)`,
      { tokensUsed: result.tokensUsed, source: "claude-api" }
    );

    // Send "prototype ready" email (fire and forget)
    const previewUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/preview/${leadId}`;
    sendPrototypeReadyEmail(lead.email, lead.name, previewUrl).catch(() => {});

    logger.log(200);

    const response = successResponse({
      leadId,
      tokensUsed: result.tokensUsed,
      status: "completed",
    });

    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    // Mark generation as failed
    await updateLead(leadId, {
      metadata: {
        ...meta,
        generation_status: "failed",
        generation_error: error instanceof Error ? error.message : "Unknown error",
      },
    });

    throw error;
  }
});
