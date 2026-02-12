/**
 * Single Lead API Route
 * GET /api/leads/[id] - Get lead by ID
 * PATCH /api/leads/[id] - Update lead
 * DELETE /api/leads/[id] - Delete lead
 */

import { NextRequest, NextResponse } from "next/server";
import {
  getLeadById,
  updateLead,
  deleteLead,
  getLeadActivities,
} from "@/lib/db/leads";
import { updateLeadSchema } from "@/lib/validations/lead";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  checkRateLimit,
  validateUuid,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";

/**
 * OPTIONS - Handle CORS preflight
 */
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

/**
 * GET - Get single lead by ID
 */
export const GET = asyncHandler(
  async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const logger = createRequestLogger(req);

    // Apply rate limiting
    await checkRateLimit(req, { maxRequests: 200, windowMs: 60 * 1000 });

    const { id } = await params;
    validateUuid(id);

    // Check if activities are requested
    const includeActivities = req.nextUrl.searchParams.get("include") === "activities";

    // Fetch lead from database
    const lead = await getLeadById(id);

    // Optionally fetch activities
    let activities;
    if (includeActivities) {
      activities = await getLeadActivities(id, 100);
    }

    logger.log(200);

    const response = successResponse({
      ...lead,
      ...(includeActivities && { activities }),
    });

    // Add CORS headers
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  }
);

/**
 * PATCH - Update lead
 */
export const PATCH = asyncHandler(
  async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const logger = createRequestLogger(req);

    // Apply rate limiting
    await checkRateLimit(req, { maxRequests: 50, windowMs: 60 * 1000 });

    const { id } = await params;
    validateUuid(id);

    // Parse and validate request body
    const body = await req.json();
    const validatedData = updateLeadSchema.parse(body);

    // Update lead in database
    const lead = await updateLead(id, validatedData);

    // Trigger n8n webhook for status updates
    if (validatedData.status && process.env.N8N_WEBHOOK_URL) {
      fetch(process.env.N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.N8N_API_KEY && {
            Authorization: `Bearer ${process.env.N8N_API_KEY}`,
          }),
        },
        body: JSON.stringify({
          event: "lead.updated",
          leadId: id,
          updates: validatedData,
          lead,
        }),
      }).catch((error) => {
        console.error("[N8N] Webhook failed:", error);
      });
    }

    logger.log(200);

    const response = successResponse(lead);

    // Add CORS headers
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  }
);

/**
 * DELETE - Delete lead
 */
export const DELETE = asyncHandler(
  async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const logger = createRequestLogger(req);

    // Apply rate limiting
    await checkRateLimit(req, { maxRequests: 20, windowMs: 60 * 1000 });

    const { id } = await params;
    validateUuid(id);

    // Delete lead from database
    await deleteLead(id);

    logger.log(204);

    const response = new NextResponse(null, { status: 204 });

    // Add CORS headers
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  }
);
