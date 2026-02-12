/**
 * Database operations for Leads
 * CRUD operations with proper error handling
 */

import { sql } from "./client";
import { DatabaseError, NotFoundError } from "@/lib/api/errors";

// Helper to type neon query results
const q = async (strings: TemplateStringsArray, ...values: unknown[]) =>
  (await sql(strings, ...values)) as any[];

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string | null;
  role: string | null;
  idea: string;
  industry: string | null;
  timeline: string | null;
  budget: string | null;
  status: "new" | "prototype_sent" | "call_booked" | "proposal_sent" | "closed_won" | "closed_lost";
  prototype_url: string | null;
  prototype_html: string | null;
  walkthrough_url: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
  expires_at: string | null;
  metadata: Record<string, unknown>;
}

export interface CreateLeadInput {
  name: string;
  email: string;
  company?: string;
  role?: string;
  idea: string;
  industry?: string;
  timeline?: string;
  budget?: string;
}

export interface UpdateLeadInput {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  idea?: string;
  industry?: string;
  timeline?: string;
  budget?: string;
  status?: Lead["status"];
  prototype_url?: string;
  prototype_html?: string;
  walkthrough_url?: string;
  notes?: string;
  metadata?: Record<string, unknown>;
}

export interface LeadFilters {
  status?: string;
  industry?: string;
  budget?: string;
  search?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  offset: number;
}

/**
 * Create a new lead
 */
export async function createLead(data: CreateLeadInput): Promise<Lead> {
  try {
    // Set expiration to 7 days from now
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const result = await q`
      INSERT INTO leads (
        name, email, company, role, idea, industry,
        timeline, budget, status, expires_at
      )
      VALUES (
        ${data.name},
        ${data.email},
        ${data.company || null},
        ${data.role || null},
        ${data.idea},
        ${data.industry || null},
        ${data.timeline || null},
        ${data.budget || null},
        'new',
        ${expiresAt.toISOString()}
      )
      RETURNING *
    `;

    return result[0] as Lead;
  } catch (error) {
    console.error("[DB] Create lead error:", error);
    throw new DatabaseError("Failed to create lead", error);
  }
}

/**
 * Get lead by ID
 */
export async function getLeadById(id: string): Promise<Lead> {
  try {
    const result = await q`
      SELECT * FROM leads
      WHERE id = ${id}
      LIMIT 1
    `;

    if (result.length === 0) {
      throw new NotFoundError("Lead");
    }

    return result[0] as Lead;
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    console.error("[DB] Get lead error:", error);
    throw new DatabaseError("Failed to get lead", error);
  }
}

/**
 * Get lead by email
 */
export async function getLeadByEmail(email: string): Promise<Lead | null> {
  try {
    const result = await q`
      SELECT * FROM leads
      WHERE email = ${email}
      LIMIT 1
    `;

    return result.length > 0 ? (result[0] as Lead) : null;
  } catch (error) {
    console.error("[DB] Get lead by email error:", error);
    throw new DatabaseError("Failed to get lead by email", error);
  }
}

/**
 * List leads with filters and pagination
 */
export async function listLeads(
  filters: LeadFilters = {},
  pagination: PaginationOptions
): Promise<{ leads: Lead[]; total: number }> {
  try {
    const conditions: string[] = [];
    const params: unknown[] = [];

    // Build WHERE clause
    if (filters.status) {
      conditions.push(`status = $${params.length + 1}`);
      params.push(filters.status);
    }

    if (filters.industry) {
      conditions.push(`industry = $${params.length + 1}`);
      params.push(filters.industry);
    }

    if (filters.budget) {
      conditions.push(`budget = $${params.length + 1}`);
      params.push(filters.budget);
    }

    if (filters.search) {
      conditions.push(`(
        name ILIKE $${params.length + 1} OR
        email ILIKE $${params.length + 1} OR
        company ILIKE $${params.length + 1} OR
        idea ILIKE $${params.length + 1}
      )`);
      params.push(`%${filters.search}%`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    // Get total count
    const countQuery = `SELECT COUNT(*) as count FROM leads ${whereClause}`;
    const countResult = await sql.query(countQuery, params);
    const total = Number(countResult[0]?.count || 0);

    // Get paginated results
    const dataQuery = `
      SELECT * FROM leads
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
    `;
    params.push(pagination.limit, pagination.offset);

    const leads = await sql.query(dataQuery, params);

    return {
      leads: leads as Lead[],
      total,
    };
  } catch (error) {
    console.error("[DB] List leads error:", error);
    throw new DatabaseError("Failed to list leads", error);
  }
}

/**
 * Update lead
 */
export async function updateLead(id: string, data: UpdateLeadInput): Promise<Lead> {
  try {
    const updates: string[] = [];
    const params: unknown[] = [];

    // Build SET clause dynamically
    Object.entries(data).forEach(([key, value]) => {
      if (key === "metadata") {
        // JSONB columns need stringified JSON for the Neon HTTP driver
        params.push(JSON.stringify(value));
      } else {
        params.push(value);
      }
      updates.push(`${key} = $${params.length}`);
    });

    if (updates.length === 0) {
      // No updates, just return current lead
      return await getLeadById(id);
    }

    params.push(id);

    const query = `
      UPDATE leads
      SET ${updates.join(", ")}, updated_at = NOW()
      WHERE id = $${params.length}
      RETURNING *
    `;

    const result = await sql.query(query, params);

    if (result.length === 0) {
      throw new NotFoundError("Lead");
    }

    return result[0] as Lead;
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    console.error("[DB] Update lead error:", error);
    throw new DatabaseError("Failed to update lead", error);
  }
}

/**
 * Delete lead
 */
export async function deleteLead(id: string): Promise<void> {
  try {
    const result = await q`
      DELETE FROM leads
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      throw new NotFoundError("Lead");
    }
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    console.error("[DB] Delete lead error:", error);
    throw new DatabaseError("Failed to delete lead", error);
  }
}

/**
 * Get lead activities/history
 */
export async function getLeadActivities(leadId: string, limit = 50): Promise<unknown[]> {
  try {
    const result = await q`
      SELECT * FROM lead_activities
      WHERE lead_id = ${leadId}
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;

    return result;
  } catch (error) {
    console.error("[DB] Get lead activities error:", error);
    throw new DatabaseError("Failed to get lead activities", error);
  }
}

/**
 * Add activity to lead
 */
export async function addLeadActivity(
  leadId: string,
  action: string,
  description: string,
  metadata: Record<string, unknown> = {}
): Promise<void> {
  try {
    await q`
      INSERT INTO lead_activities (lead_id, action, description, metadata)
      VALUES (${leadId}, ${action}, ${description}, ${JSON.stringify(metadata)})
    `;
  } catch (error) {
    console.error("[DB] Add lead activity error:", error);
    // Don't throw, activities are non-critical
  }
}

/**
 * Get analytics data
 */
export async function getAnalytics(): Promise<{
  total: number;
  byStatus: Record<string, number>;
  byIndustry: Record<string, number>;
  byBudget: Record<string, number>;
  conversionRates: {
    leadToPrototype: number;
    leadToCall: number;
    leadToClose: number;
  };
  recentLeads: Lead[];
}> {
  try {
    // Get total count
    const totalResult = await q`SELECT COUNT(*) as count FROM leads`;
    const total = Number(totalResult[0]?.count || 0);

    // Get by status
    const statusResult = await q`
      SELECT status, COUNT(*) as count
      FROM leads
      GROUP BY status
    `;
    const byStatus: Record<string, number> = {};
    statusResult.forEach((row: { status: string; count: unknown }) => {
      byStatus[row.status] = Number(row.count);
    });

    // Get by industry
    const industryResult = await q`
      SELECT industry, COUNT(*) as count
      FROM leads
      WHERE industry IS NOT NULL
      GROUP BY industry
      ORDER BY count DESC
      LIMIT 10
    `;
    const byIndustry: Record<string, number> = {};
    industryResult.forEach((row: { industry: string; count: unknown }) => {
      byIndustry[row.industry] = Number(row.count);
    });

    // Get by budget
    const budgetResult = await q`
      SELECT budget, COUNT(*) as count
      FROM leads
      WHERE budget IS NOT NULL
      GROUP BY budget
    `;
    const byBudget: Record<string, number> = {};
    budgetResult.forEach((row: { budget: string; count: unknown }) => {
      byBudget[row.budget] = Number(row.count);
    });

    // Calculate conversion rates
    const prototypeCount = (byStatus.prototype_sent || 0) + (byStatus.call_booked || 0) +
      (byStatus.proposal_sent || 0) + (byStatus.closed_won || 0);
    const callCount = (byStatus.call_booked || 0) + (byStatus.proposal_sent || 0) +
      (byStatus.closed_won || 0);
    const closeCount = byStatus.closed_won || 0;

    const conversionRates = {
      leadToPrototype: total > 0 ? (prototypeCount / total) * 100 : 0,
      leadToCall: total > 0 ? (callCount / total) * 100 : 0,
      leadToClose: total > 0 ? (closeCount / total) * 100 : 0,
    };

    // Get recent leads
    const recentResult = await q`
      SELECT * FROM leads
      ORDER BY created_at DESC
      LIMIT 10
    `;

    return {
      total,
      byStatus,
      byIndustry,
      byBudget,
      conversionRates,
      recentLeads: recentResult as Lead[],
    };
  } catch (error) {
    console.error("[DB] Get analytics error:", error);
    throw new DatabaseError("Failed to get analytics", error);
  }
}
