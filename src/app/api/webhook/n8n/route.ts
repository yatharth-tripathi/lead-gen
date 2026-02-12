/**
 * n8n Webhook API Route
 * POST /api/webhook/n8n - Receive updates from n8n workflows
 *
 * This endpoint is called by n8n to update lead status, set prototype URLs, etc.
 * Includes HMAC signature verification for security
 */

import { NextRequest, NextResponse } from "next/server";
import { updateLead, addLeadActivity } from "@/lib/db/leads";
import { webhookActionSchema } from "@/lib/validations/lead";
import { asyncHandler, successResponse } from "@/lib/api/errors";
import {
  verifyWebhookSignature,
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
 * POST - Receive updates from n8n workflows
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  const logger = createRequestLogger(req);

  // Read raw body for signature verification
  const bodyText = await req.text();

  // Verify webhook signature
  await verifyWebhookSignature(req, bodyText);

  // Parse body
  const body = JSON.parse(bodyText);

  // Validate webhook payload
  const { action, leadId, data } = webhookActionSchema.parse(body);

  // Handle different webhook actions
  let result;

  switch (action) {
    case "update_status":
      result = await updateLead(leadId, {
        status: data.status as
          | "new"
          | "prototype_sent"
          | "call_booked"
          | "proposal_sent"
          | "closed_won"
          | "closed_lost",
      });

      // Log activity
      await addLeadActivity(
        leadId,
        "status_updated",
        `Status updated to ${data.status}`,
        { old_status: result.status, new_status: data.status, source: "n8n" }
      );
      break;

    case "set_prototype_url":
      result = await updateLead(leadId, {
        prototype_url: data.url as string,
        status: "prototype_sent",
      });

      // Log activity
      await addLeadActivity(
        leadId,
        "prototype_set",
        "Prototype URL added",
        { url: data.url, source: "n8n" }
      );
      break;

    case "set_walkthrough_url":
      result = await updateLead(leadId, {
        walkthrough_url: data.url as string,
      });

      // Log activity
      await addLeadActivity(
        leadId,
        "walkthrough_set",
        "Walkthrough URL added",
        { url: data.url, source: "n8n" }
      );
      break;

    case "add_note":
      // Append note to existing notes
      const currentLead = result || (await updateLead(leadId, {}));
      const timestamp = new Date().toISOString();
      const newNote = `[${timestamp}] ${data.note}`;
      const updatedNotes = currentLead.notes
        ? `${currentLead.notes}\n${newNote}`
        : newNote;

      result = await updateLead(leadId, {
        notes: updatedNotes,
      });

      // Log activity
      await addLeadActivity(
        leadId,
        "note_added",
        data.note as string,
        { source: "n8n" }
      );
      break;

    case "update_lead":
      // General update action - update any fields
      result = await updateLead(leadId, data);

      // Log activity
      await addLeadActivity(
        leadId,
        "lead_updated",
        "Lead updated via n8n",
        { fields: Object.keys(data), source: "n8n" }
      );
      break;

    default:
      throw new Error(`Unknown action: ${action}`);
  }

  logger.log(200);

  const response = successResponse({
    message: "Webhook processed successfully",
    action,
    leadId,
    lead: result,
  });

  // Add CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
});
