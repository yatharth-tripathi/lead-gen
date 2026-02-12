/**
 * Leads API Route
 * GET /api/leads — List all leads with filters
 * POST /api/leads — Create new lead + send welcome email
 */

import { NextRequest, NextResponse } from "next/server";
import { createLead, listLeads } from "@/lib/db/leads";
import { createLeadSchema, leadFiltersSchema } from "@/lib/validations/lead";
import {
  asyncHandler,
  successResponse,
  paginatedResponse,
} from "@/lib/api/errors";
import {
  checkRateLimit,
  validatePagination,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";
import { sendWelcomeEmail } from "@/lib/email/send";

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

/**
 * GET — List all leads with filters and pagination
 */
export const GET = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);
  await checkRateLimit(req, { maxRequests: 100, windowMs: 60 * 1000 });

  const searchParams = req.nextUrl.searchParams;
  const pagination = validatePagination(searchParams);

  const filters = leadFiltersSchema.parse({
    status: searchParams.get("status") || undefined,
    industry: searchParams.get("industry") || undefined,
    budget: searchParams.get("budget") || undefined,
    search: searchParams.get("search") || undefined,
  });

  const { leads, total } = await listLeads(filters, pagination);

  logger.log(200);

  const response = paginatedResponse(leads, total, pagination.page, pagination.limit);
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});

/**
 * POST — Create new lead
 * Returns the lead ID so the frontend can redirect to /preview/[id]
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);
  await checkRateLimit(req, { maxRequests: 10, windowMs: 60 * 1000 });

  const body = await req.json();
  const validatedData = createLeadSchema.parse(body);

  const lead = await createLead(validatedData);

  // Send welcome email (fire and forget)
  const previewUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/preview/${lead.id}`;
  sendWelcomeEmail(lead.email, lead.name, previewUrl).catch(() => {});

  logger.log(201);

  const response = successResponse(
    {
      id: lead.id,
      email: lead.email,
      name: lead.name,
      status: lead.status,
      created_at: lead.created_at,
    },
    201
  );

  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});
