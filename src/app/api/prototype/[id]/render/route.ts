/**
 * Prototype Render Route
 * GET /api/prototype/[id]/render — Serves the generated HTML prototype
 *
 * Used as iframe src in the preview page.
 */

import { NextRequest, NextResponse } from "next/server";
import { getLeadById } from "@/lib/db/leads";
import { validateUuid } from "@/lib/api/middleware";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    validateUuid(id);

    const lead = await getLeadById(id);

    if (!lead.prototype_html) {
      return new NextResponse("Prototype not yet generated", { status: 404 });
    }

    return new NextResponse(lead.prototype_html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
