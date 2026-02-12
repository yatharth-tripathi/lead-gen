import { getDb } from './index';
import { leads, prototypes, activities, conversations, messages } from './schema';
import { eq, and, gte, lte, desc, asc, sql, count } from 'drizzle-orm';
import type { Lead, Prototype, Activity, Conversation } from './schema';

/**
 * Utility functions for common database operations
 */

// ============================================
// LEAD QUERIES
// ============================================

/**
 * Get leads by status
 */
export async function getLeadsByStatus(status: string, limit = 50) {
  const db = getDb();
  return await db
    .select()
    .from(leads)
    .where(eq(leads.status, status))
    .orderBy(desc(leads.created_at))
    .limit(limit);
}

/**
 * Get leads assigned to a user
 */
export async function getLeadsAssignedToUser(userId: string, limit = 50) {
  const db = getDb();
  return await db
    .select()
    .from(leads)
    .where(eq(leads.assigned_to, userId))
    .orderBy(desc(leads.created_at))
    .limit(limit);
}

/**
 * Get hot leads (high score and qualification status)
 */
export async function getHotLeads(minScore = 75, limit = 20) {
  const db = getDb();
  return await db
    .select()
    .from(leads)
    .where(
      and(
        gte(leads.score, minScore),
        eq(leads.qualification_status, 'hot')
      )
    )
    .orderBy(desc(leads.score))
    .limit(limit);
}

/**
 * Get leads needing follow-up
 */
export async function getLeadsNeedingFollowUp() {
  const db = getDb();
  const now = new Date();

  return await db
    .select()
    .from(leads)
    .where(
      and(
        lte(leads.next_follow_up, now),
        eq(leads.status, 'contacted')
      )
    )
    .orderBy(asc(leads.next_follow_up));
}

/**
 * Update lead status
 */
export async function updateLeadStatus(
  leadId: string,
  status: string,
  additionalData?: Partial<Lead>
) {
  const db = getDb();
  return await db
    .update(leads)
    .set({
      status,
      ...additionalData,
      updated_at: new Date(),
    })
    .where(eq(leads.id, leadId))
    .returning();
}

// ============================================
// PROTOTYPE QUERIES
// ============================================

/**
 * Get prototypes by status
 */
export async function getPrototypesByStatus(status: string, limit = 50) {
  const db = getDb();
  return await db
    .select()
    .from(prototypes)
    .where(eq(prototypes.status, status))
    .orderBy(desc(prototypes.created_at))
    .limit(limit);
}

/**
 * Get prototypes for a lead
 */
export async function getPrototypesForLead(leadId: string) {
  const db = getDb();
  return await db
    .select()
    .from(prototypes)
    .where(eq(prototypes.lead_id, leadId))
    .orderBy(desc(prototypes.created_at));
}

/**
 * Update prototype status
 */
export async function updatePrototypeStatus(
  prototypeId: string,
  status: string,
  additionalData?: Partial<Prototype>
) {
  const db = getDb();
  return await db
    .update(prototypes)
    .set({
      status,
      ...additionalData,
      updated_at: new Date(),
    })
    .where(eq(prototypes.id, prototypeId))
    .returning();
}

// ============================================
// ACTIVITY QUERIES
// ============================================

/**
 * Get activities for a lead
 */
export async function getActivitiesForLead(leadId: string, limit = 50) {
  const db = getDb();
  return await db
    .select()
    .from(activities)
    .where(eq(activities.lead_id, leadId))
    .orderBy(desc(activities.created_at))
    .limit(limit);
}

/**
 * Get upcoming activities
 */
export async function getUpcomingActivities(limit = 20) {
  const db = getDb();
  const now = new Date();

  return await db
    .select()
    .from(activities)
    .where(
      and(
        gte(activities.scheduled_at, now),
        eq(activities.status, 'scheduled')
      )
    )
    .orderBy(asc(activities.scheduled_at))
    .limit(limit);
}

/**
 * Create activity
 */
export async function createActivity(activityData: Partial<Activity>) {
  const db = getDb();
  return await db
    .insert(activities)
    .values({
      ...activityData,
      created_at: new Date(),
      updated_at: new Date(),
    } as any)
    .returning();
}

// ============================================
// CONVERSATION QUERIES
// ============================================

/**
 * Get conversations for a lead
 */
export async function getConversationsForLead(leadId: string) {
  const db = getDb();
  return await db
    .select()
    .from(conversations)
    .where(eq(conversations.lead_id, leadId))
    .orderBy(desc(conversations.last_message_at));
}

/**
 * Get conversation with messages
 */
export async function getConversationWithMessages(conversationId: string) {
  const db = getDb();

  const conversation = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, conversationId))
    .limit(1);

  if (conversation.length === 0) {
    return null;
  }

  const conversationMessages = await db
    .select()
    .from(messages)
    .where(eq(messages.conversation_id, conversationId))
    .orderBy(asc(messages.created_at));

  return {
    ...conversation[0],
    messages: conversationMessages,
  };
}

/**
 * Create message in conversation
 */
export async function createMessage(
  conversationId: string,
  messageData: Partial<typeof messages.$inferInsert>
) {
  const db = getDb();

  // Create message
  const [message] = await db
    .insert(messages)
    .values({
      conversation_id: conversationId,
      ...messageData,
      created_at: new Date(),
      updated_at: new Date(),
    } as any)
    .returning();

  // Update conversation last_message_at
  await db
    .update(conversations)
    .set({
      last_message_at: new Date(),
      updated_at: new Date(),
    })
    .where(eq(conversations.id, conversationId));

  return message;
}

// ============================================
// ANALYTICS QUERIES
// ============================================

/**
 * Get lead statistics
 */
export async function getLeadStats() {
  const db = getDb();

  const stats = await db
    .select({
      status: leads.status,
      count: count(),
    })
    .from(leads)
    .groupBy(leads.status);

  return stats;
}

/**
 * Get prototype statistics
 */
export async function getPrototypeStats() {
  const db = getDb();

  const stats = await db
    .select({
      status: prototypes.status,
      count: count(),
    })
    .from(prototypes)
    .groupBy(prototypes.status);

  return stats;
}

/**
 * Get activity statistics by type
 */
export async function getActivityStatsByType() {
  const db = getDb();

  const stats = await db
    .select({
      type: activities.type,
      count: count(),
    })
    .from(activities)
    .groupBy(activities.type);

  return stats;
}

/**
 * Get lead conversion rate
 */
export async function getLeadConversionRate() {
  const db = getDb();

  const totalLeads = await db.select({ count: count() }).from(leads);
  const wonLeads = await db
    .select({ count: count() })
    .from(leads)
    .where(eq(leads.status, 'won'));

  const total = totalLeads[0]?.count || 0;
  const won = wonLeads[0]?.count || 0;

  return {
    total,
    won,
    rate: total > 0 ? (won / total) * 100 : 0,
  };
}

// ============================================
// SEARCH QUERIES
// ============================================

/**
 * Search leads by email or name
 */
export async function searchLeads(query: string, limit = 20) {
  const db = getDb();

  return await db
    .select()
    .from(leads)
    .where(
      sql`
        ${leads.email} ILIKE ${`%${query}%`} OR
        ${leads.first_name} ILIKE ${`%${query}%`} OR
        ${leads.last_name} ILIKE ${`%${query}%`} OR
        ${leads.company} ILIKE ${`%${query}%`}
      `
    )
    .limit(limit);
}

// ============================================
// PAGINATION UTILITIES
// ============================================

export interface PaginationOptions {
  page?: number;
  pageSize?: number;
  orderBy?: 'asc' | 'desc';
}

/**
 * Get paginated leads
 */
export async function getPaginatedLeads(options: PaginationOptions = {}) {
  const { page = 1, pageSize = 20, orderBy: order = 'desc' } = options;
  const db = getDb();

  const offset = (page - 1) * pageSize;

  const [items, totalCount] = await Promise.all([
    db
      .select()
      .from(leads)
      .orderBy(order === 'desc' ? desc(leads.created_at) : asc(leads.created_at))
      .limit(pageSize)
      .offset(offset),
    db.select({ count: count() }).from(leads),
  ]);

  const total = totalCount[0]?.count || 0;

  return {
    items,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      hasNext: page * pageSize < total,
      hasPrev: page > 1,
    },
  };
}

/**
 * Get paginated prototypes
 */
export async function getPaginatedPrototypes(options: PaginationOptions = {}) {
  const { page = 1, pageSize = 20, orderBy: order = 'desc' } = options;
  const db = getDb();

  const offset = (page - 1) * pageSize;

  const [items, totalCount] = await Promise.all([
    db
      .select()
      .from(prototypes)
      .orderBy(order === 'desc' ? desc(prototypes.created_at) : asc(prototypes.created_at))
      .limit(pageSize)
      .offset(offset),
    db.select({ count: count() }).from(prototypes),
  ]);

  const total = totalCount[0]?.count || 0;

  return {
    items,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      hasNext: page * pageSize < total,
      hasPrev: page > 1,
    },
  };
}
