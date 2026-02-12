/**
 * Health Check API Route
 * GET /api/health - System health status
 *
 * Returns health status of the application and its dependencies
 */

import { NextRequest, NextResponse } from "next/server";
import { healthCheck } from "@/lib/db/client";
import { corsHeaders } from "@/lib/api/middleware";

export const dynamic = "force-dynamic";

/**
 * OPTIONS - Handle CORS preflight
 */
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

/**
 * GET - Health check
 */
export async function GET(req: NextRequest) {
  const startTime = Date.now();

  // Check database health
  const dbHealth = await healthCheck();

  // Check environment variables
  const envCheck = {
    DATABASE_URL: !!process.env.DATABASE_URL,
    N8N_WEBHOOK_URL: !!process.env.N8N_WEBHOOK_URL,
    N8N_API_KEY: !!process.env.N8N_API_KEY,
  };

  const allEnvVarsPresent = Object.values(envCheck).every(Boolean);

  // Overall health status
  const isHealthy = dbHealth.status === "healthy" && allEnvVarsPresent;
  const overallLatency = Date.now() - startTime;

  const status = isHealthy ? 200 : 503;

  const response = NextResponse.json(
    {
      status: isHealthy ? "healthy" : "unhealthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      latency: `${overallLatency}ms`,
      checks: {
        database: {
          status: dbHealth.status,
          latency: dbHealth.latency ? `${dbHealth.latency}ms` : undefined,
          error: dbHealth.error,
        },
        environment: {
          status: allEnvVarsPresent ? "healthy" : "unhealthy",
          variables: envCheck,
        },
      },
      version: process.env.npm_package_version || "1.0.0",
      node_version: process.version,
    },
    { status }
  );

  // Add CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // No caching for health checks
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");

  return response;
}
