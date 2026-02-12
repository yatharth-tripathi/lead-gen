/**
 * Analytics API Route
 * GET /api/analytics - Get comprehensive analytics data
 *
 * Provides advanced metrics including:
 * - Total leads and conversion rates
 * - Breakdown by status, industry, budget
 * - Time-series data (daily, weekly, monthly)
 * - Funnel analysis
 * - Recent activity
 */

import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db/client";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  checkRateLimit,
  corsHeaders,
  createRequestLogger,
} from "@/lib/api/middleware";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const query = async (q: string): Promise<any[]> =>
  (await (sql as any).unsafe(q)) as any[];

interface TimeSeriesData {
  date: string;
  count: number;
}

interface ConversionFunnel {
  stage: string;
  count: number;
  percentage: number;
}

/**
 * OPTIONS - Handle CORS preflight
 */
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

/**
 * GET - Get analytics data
 */
export const GET = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Apply rate limiting
  await checkRateLimit(req, { maxRequests: 50, windowMs: 60 * 1000 });

  // Get query parameters
  const searchParams = req.nextUrl.searchParams;
  const period = searchParams.get("period") || "30d"; // 7d, 30d, 90d, all
  const includeTimeSeries = searchParams.get("include_timeseries") === "true";

  // Calculate date range based on period
  let dateFilter = "";
  if (period === "7d") {
    dateFilter = "WHERE created_at >= NOW() - INTERVAL '7 days'";
  } else if (period === "30d") {
    dateFilter = "WHERE created_at >= NOW() - INTERVAL '30 days'";
  } else if (period === "90d") {
    dateFilter = "WHERE created_at >= NOW() - INTERVAL '90 days'";
  }
  // 'all' means no filter

  // Get total count
  const totalResult = await query(`
    SELECT COUNT(*) as count FROM leads ${dateFilter}
  `);
  const total = Number(totalResult[0]?.count || 0);

  // Get breakdown by status
  const statusResult = await query(`
    SELECT status, COUNT(*) as count
    FROM leads ${dateFilter}
    GROUP BY status
    ORDER BY count DESC
  `);
  const byStatus: Record<string, number> = {};
  statusResult.forEach((row: { status: string; count: unknown }) => {
    byStatus[row.status] = Number(row.count);
  });

  // Get breakdown by industry
  const industryResult = await query(`
    SELECT industry, COUNT(*) as count
    FROM leads
    ${dateFilter}
    ${dateFilter ? "AND" : "WHERE"} industry IS NOT NULL
    GROUP BY industry
    ORDER BY count DESC
    LIMIT 10
  `);
  const byIndustry: Record<string, number> = {};
  industryResult.forEach((row: { industry: string; count: unknown }) => {
    byIndustry[row.industry] = Number(row.count);
  });

  // Get breakdown by budget
  const budgetResult = await query(`
    SELECT budget, COUNT(*) as count
    FROM leads
    ${dateFilter}
    ${dateFilter ? "AND" : "WHERE"} budget IS NOT NULL
    GROUP BY budget
    ORDER BY count DESC
  `);
  const byBudget: Record<string, number> = {};
  budgetResult.forEach((row: { budget: string; count: unknown }) => {
    byBudget[row.budget] = Number(row.count);
  });

  // Get breakdown by timeline
  const timelineResult = await query(`
    SELECT timeline, COUNT(*) as count
    FROM leads
    ${dateFilter}
    ${dateFilter ? "AND" : "WHERE"} timeline IS NOT NULL
    GROUP BY timeline
    ORDER BY count DESC
  `);
  const byTimeline: Record<string, number> = {};
  timelineResult.forEach((row: { timeline: string; count: unknown }) => {
    byTimeline[row.timeline] = Number(row.count);
  });

  // Calculate conversion rates
  const prototypeCount =
    (byStatus.prototype_sent || 0) +
    (byStatus.call_booked || 0) +
    (byStatus.proposal_sent || 0) +
    (byStatus.closed_won || 0);
  const callCount =
    (byStatus.call_booked || 0) +
    (byStatus.proposal_sent || 0) +
    (byStatus.closed_won || 0);
  const proposalCount =
    (byStatus.proposal_sent || 0) + (byStatus.closed_won || 0);
  const closeCount = byStatus.closed_won || 0;

  const conversionRates = {
    leadToPrototype: total > 0 ? (prototypeCount / total) * 100 : 0,
    leadToCall: total > 0 ? (callCount / total) * 100 : 0,
    leadToProposal: total > 0 ? (proposalCount / total) * 100 : 0,
    leadToClose: total > 0 ? (closeCount / total) * 100 : 0,
    prototypeToCall: prototypeCount > 0 ? (callCount / prototypeCount) * 100 : 0,
    callToProposal: callCount > 0 ? (proposalCount / callCount) * 100 : 0,
    proposalToClose: proposalCount > 0 ? (closeCount / proposalCount) * 100 : 0,
  };

  // Conversion funnel
  const funnel: ConversionFunnel[] = [
    { stage: "New Leads", count: total, percentage: 100 },
    {
      stage: "Prototype Sent",
      count: prototypeCount,
      percentage: total > 0 ? (prototypeCount / total) * 100 : 0,
    },
    {
      stage: "Call Booked",
      count: callCount,
      percentage: total > 0 ? (callCount / total) * 100 : 0,
    },
    {
      stage: "Proposal Sent",
      count: proposalCount,
      percentage: total > 0 ? (proposalCount / total) * 100 : 0,
    },
    {
      stage: "Closed Won",
      count: closeCount,
      percentage: total > 0 ? (closeCount / total) * 100 : 0,
    },
  ];

  // Get recent leads
  const recentLeadsResult = await query(`
    SELECT id, name, email, company, industry, status, created_at
    FROM leads
    ${dateFilter}
    ORDER BY created_at DESC
    LIMIT 10
  `);

  // Get top performing industries (by close rate)
  const industryPerformanceResult = await query(`
    SELECT
      industry,
      COUNT(*) as total,
      SUM(CASE WHEN status = 'closed_won' THEN 1 ELSE 0 END) as closed,
      ROUND(100.0 * SUM(CASE WHEN status = 'closed_won' THEN 1 ELSE 0 END) / COUNT(*), 2) as close_rate
    FROM leads
    ${dateFilter}
    ${dateFilter ? "AND" : "WHERE"} industry IS NOT NULL
    GROUP BY industry
    HAVING COUNT(*) >= 3
    ORDER BY close_rate DESC
    LIMIT 5
  `);

  // Time series data (optional)
  let timeSeries: TimeSeriesData[] = [];
  if (includeTimeSeries) {
    const days = period === "7d" ? 7 : period === "30d" ? 30 : period === "90d" ? 90 : 30;

    const timeSeriesResult = await query(`
      SELECT
        DATE(created_at) as date,
        COUNT(*) as count
      FROM leads
      WHERE created_at >= NOW() - INTERVAL '${days} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    timeSeries = timeSeriesResult.map((row: { date: Date; count: unknown }) => ({
      date: row.date.toISOString().split("T")[0],
      count: Number(row.count),
    }));
  }

  // Average time to conversion (in days)
  const avgTimeToConversionResult = await query(`
    SELECT
      AVG(EXTRACT(EPOCH FROM (updated_at - created_at)) / 86400)::numeric(10,1) as avg_days
    FROM leads
    WHERE status IN ('closed_won', 'closed_lost')
    ${dateFilter ? dateFilter.replace("WHERE", "AND") : ""}
  `);
  const avgTimeToConversion = Number(
    avgTimeToConversionResult[0]?.avg_days || 0
  );

  // Response time metrics (time until prototype sent)
  const avgResponseTimeResult = await query(`
    SELECT
      AVG(EXTRACT(EPOCH FROM (updated_at - created_at)) / 3600)::numeric(10,1) as avg_hours
    FROM leads
    WHERE status IN ('prototype_sent', 'call_booked', 'proposal_sent', 'closed_won')
    ${dateFilter ? dateFilter.replace("WHERE", "AND") : ""}
  `);
  const avgResponseTime = Number(avgResponseTimeResult[0]?.avg_hours || 0);

  logger.log(200);

  const response = successResponse({
    summary: {
      total,
      period,
      avgTimeToConversion: `${avgTimeToConversion} days`,
      avgResponseTime: `${avgResponseTime} hours`,
    },
    byStatus,
    byIndustry,
    byBudget,
    byTimeline,
    conversionRates: {
      leadToPrototype: `${conversionRates.leadToPrototype.toFixed(1)}%`,
      leadToCall: `${conversionRates.leadToCall.toFixed(1)}%`,
      leadToProposal: `${conversionRates.leadToProposal.toFixed(1)}%`,
      leadToClose: `${conversionRates.leadToClose.toFixed(1)}%`,
      prototypeToCall: `${conversionRates.prototypeToCall.toFixed(1)}%`,
      callToProposal: `${conversionRates.callToProposal.toFixed(1)}%`,
      proposalToClose: `${conversionRates.proposalToClose.toFixed(1)}%`,
    },
    funnel,
    topIndustries: industryPerformanceResult,
    recentLeads: recentLeadsResult,
    ...(includeTimeSeries && { timeSeries }),
  });

  // Add CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Cache for 5 minutes
  response.headers.set("Cache-Control", "public, max-age=300, s-maxage=300");

  return response;
});
