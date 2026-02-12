/**
 * Prototype Delivery API Route
 * GET /api/prototype/[id] - Get prototype details for delivery page
 */

import { NextRequest, NextResponse } from "next/server";
import { getLeadById } from "@/lib/db/leads";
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
 * GET - Fetch prototype data for delivery page
 */
export const GET = asyncHandler(
  async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const logger = createRequestLogger(req);

    // Apply rate limiting (allow more requests for public prototype access)
    await checkRateLimit(req, { maxRequests: 500, windowMs: 60 * 1000 });

    const { id } = await params;
    validateUuid(id);

    // Fetch lead from database
    const lead = await getLeadById(id);

    // Check if prototype has expired (7 days from creation)
    const expiresAt = lead.expires_at ? new Date(lead.expires_at) : null;
    const isExpired = expiresAt ? new Date() > expiresAt : false;

    // Calculate days until expiration
    let daysUntilExpiration = 0;
    if (expiresAt && !isExpired) {
      const now = new Date();
      const diff = expiresAt.getTime() - now.getTime();
      daysUntilExpiration = Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    logger.log(200);

    const meta = (lead.metadata || {}) as Record<string, unknown>;

    const response = successResponse({
      id: lead.id,
      name: lead.name,
      company: lead.company,
      industry: lead.industry,
      idea: lead.idea,
      prototype_url: lead.prototype_url,
      walkthrough_url: lead.walkthrough_url,
      status: lead.status,
      is_expired: isExpired,
      expires_at: expiresAt?.toISOString() || null,
      days_until_expiration: daysUntilExpiration,
      created_at: lead.created_at,
      generation_status: meta.generation_status || null,
    });

    // Add CORS headers
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    // Don't cache during generation — poll needs fresh data
    const isGenerating = meta.generation_status === "generating" || (!lead.prototype_url && lead.status === "new");
    response.headers.set("Cache-Control", isGenerating ? "no-store" : "public, max-age=300, s-maxage=300");

    return response;
  }
);
