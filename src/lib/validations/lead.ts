import { z } from "zod";

export const createLeadSchema = z.object({
  name: z.string().min(2, "Name is required").max(100).trim(),
  email: z.string().email("Invalid email").max(255).toLowerCase().trim(),
  company: z.string().max(200).trim().optional().default(""),
  role: z.string().max(100).trim().optional().default(""),
  idea: z.string().min(10, "Describe your idea (at least 10 characters)").max(5000).trim(),
  industry: z.string().max(100).optional().default(""),
  timeline: z.string().max(100).optional().default(""),
  budget: z.string().max(100).optional().default(""),
});

export const updateLeadSchema = z.object({
  name: z.string().min(2).max(100).trim().optional(),
  email: z.string().email().max(255).toLowerCase().trim().optional(),
  company: z.string().max(200).trim().optional(),
  role: z.string().max(100).trim().optional(),
  idea: z.string().max(5000).trim().optional(),
  industry: z.string().max(100).optional(),
  timeline: z.string().max(100).optional(),
  budget: z.string().max(100).optional(),
  status: z
    .enum(["new", "prototype_sent", "call_booked", "proposal_sent", "closed_won", "closed_lost"])
    .optional(),
  prototype_url: z.string().url().optional(),
  walkthrough_url: z.string().url().optional(),
  notes: z.string().max(10000).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const leadFiltersSchema = z.object({
  status: z.string().optional(),
  industry: z.string().optional(),
  budget: z.string().optional(),
  search: z.string().max(200).optional(),
});

export const webhookActionSchema = z.object({
  action: z.enum([
    "update_status",
    "set_prototype_url",
    "set_walkthrough_url",
    "add_note",
    "update_lead",
  ]),
  leadId: z.string().min(1, "Lead ID is required"),
  data: z.record(z.string(), z.unknown()),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
export type LeadFilters = z.infer<typeof leadFiltersSchema>;
export type WebhookAction = z.infer<typeof webhookActionSchema>;
