/**
 * Prototype Generation API Route
 * POST /api/generate - Generate AI prototype for a lead
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generatePrototype } from "@/lib/ai/generate-prototype";
import { getLeadById, updateLead, addLeadActivity } from "@/lib/db/leads";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  checkRateLimit,
  validateUuid,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";
import { UnauthorizedError } from "@/lib/api/errors";
import { z } from "zod";

const generateSchema = z.object({
  leadId: z.string().min(1, "Lead ID is required"),
});

/**
 * POST - Generate prototype for a lead
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Require authentication
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new UnauthorizedError("Authentication required");
  }

  // Rate limit: 5 generations per minute (protects API costs)
  await checkRateLimit(req, { maxRequests: 5, windowMs: 60 * 1000 });

  const body = await req.json();
  const { leadId } = generateSchema.parse(body);
  validateUuid(leadId);

  // Fetch the lead
  const lead = await getLeadById(leadId);

  // Generate prototype
  const result = await generatePrototype({
    idea: lead.idea,
    industry: lead.industry || undefined,
    company: lead.company || undefined,
    name: lead.name,
  });

  // Store the generated HTML as a data URL (for preview)
  // In production, you'd upload to S3/Vercel Blob and get a real URL
  const base64Html = Buffer.from(result.html).toString("base64");
  const prototypeUrl = `data:text/html;base64,${base64Html}`;

  // Update lead with prototype URL and status
  await updateLead(leadId, {
    prototype_url: prototypeUrl,
    status: "prototype_sent",
  });

  // Log activity
  await addLeadActivity(
    leadId,
    "prototype_generated",
    `AI prototype generated (${result.tokensUsed.input + result.tokensUsed.output} tokens)`,
    {
      tokensUsed: result.tokensUsed,
      source: "claude-api",
    }
  );

  logger.log(200);

  const response = successResponse({
    leadId,
    tokensUsed: result.tokensUsed,
    prototypeGenerated: true,
  });

  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});
