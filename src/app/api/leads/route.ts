/**
 * Leads API Route
 * GET /api/leads - List all leads with filters
 * POST /api/leads - Create new lead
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

/**
 * OPTIONS - Handle CORS preflight
 */
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

/**
 * GET - List all leads with filters and pagination
 */
export const GET = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Apply rate limiting (100 requests per minute)
  await checkRateLimit(req, { maxRequests: 100, windowMs: 60 * 1000 });

  // Parse query parameters
  const searchParams = req.nextUrl.searchParams;
  const pagination = validatePagination(searchParams);

  // Parse filters
  const filters = leadFiltersSchema.parse({
    status: searchParams.get("status") || undefined,
    industry: searchParams.get("industry") || undefined,
    budget: searchParams.get("budget") || undefined,
    search: searchParams.get("search") || undefined,
  });

  // Fetch leads from database
  const { leads, total } = await listLeads(filters, pagination);

  logger.log(200);

  const response = paginatedResponse(leads, total, pagination.page, pagination.limit);

  // Add CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});

/**
 * POST - Create new lead
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Apply rate limiting (10 new leads per minute per IP)
  await checkRateLimit(req, { maxRequests: 10, windowMs: 60 * 1000 });

  // Parse and validate request body
  const body = await req.json();
  const validatedData = createLeadSchema.parse(body);

  // Create lead in database
  const lead = await createLead(validatedData);

  // TODO: Trigger n8n webhook asynchronously
  if (process.env.N8N_WEBHOOK_URL) {
    fetch(process.env.N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.N8N_API_KEY && {
          Authorization: `Bearer ${process.env.N8N_API_KEY}`,
        }),
      },
      body: JSON.stringify({
        event: "lead.created",
        lead,
      }),
    }).catch((error) => {
      console.error("[N8N] Webhook failed:", error);
    });
  }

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

  // Add CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});
