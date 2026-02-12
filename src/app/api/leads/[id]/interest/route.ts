/**
 * Interest Tracking API Route
 * POST /api/leads/[id]/interest — Record user interest from preview page
 */

import { NextRequest, NextResponse } from "next/server";
import { getLeadById, updateLead, addLeadActivity } from "@/lib/db/leads";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  checkRateLimit,
  validateUuid,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";
import { sendInterestNotification } from "@/lib/email/send";
import { z } from "zod";

const interestSchema = z.object({
  message: z.string().max(1000).optional().default(""),
  phone: z.string().max(50).optional().default(""),
});

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export const POST = asyncHandler(
  async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const logger = createRequestLogger(req);

    await checkRateLimit(req, { maxRequests: 10, windowMs: 60 * 1000 });

    const { id } = await params;
    validateUuid(id);

    const body = await req.json();
    const { message, phone } = interestSchema.parse(body);

    const lead = await getLeadById(id);

    // Update lead with interest data
    const currentMeta = (lead.metadata || {}) as Record<string, unknown>;
    await updateLead(id, {
      status: "call_booked",
      metadata: {
        ...currentMeta,
        interested: true,
        interested_at: new Date().toISOString(),
        interest_message: message,
        interest_phone: phone,
      },
    });

    // Log activity
    await addLeadActivity(id, "interest_shown", "Lead expressed interest from preview page", {
      message,
      phone,
    });

    // Send notification email to admin (fire and forget)
    sendInterestNotification(
      lead.name,
      lead.email,
      lead.company || "",
      message
    ).catch(() => {});

    logger.log(200);

    const response = successResponse({ recorded: true });
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  }
);
