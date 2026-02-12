import { pgTable, uuid, text, timestamp, varchar, jsonb, boolean, integer, index, uniqueIndex, primaryKey, type AnyPgColumn } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

// ============================================
// ORGANIZATIONS TABLE
// ============================================
export const organizations = pgTable('organizations', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  domain: varchar('domain', { length: 255 }),
  industry: varchar('industry', { length: 100 }),
  size: varchar('size', { length: 50 }), // e.g., "1-10", "11-50", "51-200", etc.
  location: varchar('location', { length: 255 }),
  website: varchar('website', { length: 255 }),
  description: text('description'),
  logo_url: varchar('logo_url', { length: 500 }),
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  domainIdx: uniqueIndex('organizations_domain_idx').on(table.domain),
  nameIdx: index('organizations_name_idx').on(table.name),
}));

// ============================================
// USERS TABLE
// ============================================
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  email: varchar('email', { length: 255 }).notNull(),
  first_name: varchar('first_name', { length: 100 }),
  last_name: varchar('last_name', { length: 100 }),
  full_name: varchar('full_name', { length: 255 }),
  title: varchar('title', { length: 255 }),
  phone: varchar('phone', { length: 50 }),
  linkedin_url: varchar('linkedin_url', { length: 500 }),
  avatar_url: varchar('avatar_url', { length: 500 }),
  role: varchar('role', { length: 50 }).default('user'), // user, admin, owner
  timezone: varchar('timezone', { length: 100 }),
  preferences: jsonb('preferences').$type<{
    email_notifications?: boolean;
    slack_notifications?: boolean;
    theme?: 'light' | 'dark' | 'auto';
    [key: string]: any;
  }>().default({}),
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  last_login_at: timestamp('last_login_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  emailIdx: uniqueIndex('users_email_idx').on(table.email),
  orgIdx: index('users_organization_id_idx').on(table.organization_id),
}));

// ============================================
// LEADS TABLE
// ============================================
export const leads = pgTable('leads', {
  id: uuid('id').defaultRandom().primaryKey(),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'set null' }),
  user_id: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  assigned_to: uuid('assigned_to').references(() => users.id, { onDelete: 'set null' }),

  // Lead information
  email: varchar('email', { length: 255 }).notNull(),
  first_name: varchar('first_name', { length: 100 }),
  last_name: varchar('last_name', { length: 100 }),
  company: varchar('company', { length: 255 }),
  title: varchar('title', { length: 255 }),
  phone: varchar('phone', { length: 50 }),

  // Lead status
  status: varchar('status', { length: 50 }).default('new').notNull(), // new, contacted, qualified, demo_scheduled, proposal_sent, won, lost
  source: varchar('source', { length: 100 }), // website, linkedin, referral, cold_outreach, etc.
  campaign: varchar('campaign', { length: 255 }),

  // Lead details
  industry: varchar('industry', { length: 100 }),
  company_size: varchar('company_size', { length: 50 }),
  budget: varchar('budget', { length: 50 }),
  timeline: varchar('timeline', { length: 100 }),
  pain_points: text('pain_points'),
  notes: text('notes'),

  // Scoring
  score: integer('score').default(0), // Lead score 0-100
  qualification_status: varchar('qualification_status', { length: 50 }), // cold, warm, hot

  // Engagement tracking
  last_contacted_at: timestamp('last_contacted_at'),
  next_follow_up: timestamp('next_follow_up'),

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  emailIdx: index('leads_email_idx').on(table.email),
  statusIdx: index('leads_status_idx').on(table.status),
  assignedToIdx: index('leads_assigned_to_idx').on(table.assigned_to),
  orgIdx: index('leads_organization_id_idx').on(table.organization_id),
  nextFollowUpIdx: index('leads_next_follow_up_idx').on(table.next_follow_up),
}));

// ============================================
// PROTOTYPES TABLE
// ============================================
export const prototypes = pgTable('prototypes', {
  id: uuid('id').defaultRandom().primaryKey(),
  lead_id: uuid('lead_id').references(() => leads.id, { onDelete: 'cascade' }),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  created_by: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),

  // Prototype details
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  type: varchar('type', { length: 100 }), // landing_page, web_app, mobile_app, api, etc.
  status: varchar('status', { length: 50 }).default('draft').notNull(), // draft, in_progress, deployed, archived

  // Technical details
  tech_stack: jsonb('tech_stack').$type<{
    frontend?: string[];
    backend?: string[];
    database?: string[];
    infrastructure?: string[];
    [key: string]: any;
  }>().default({}),

  // URLs
  preview_url: varchar('preview_url', { length: 500 }),
  production_url: varchar('production_url', { length: 500 }),
  repository_url: varchar('repository_url', { length: 500 }),
  figma_url: varchar('figma_url', { length: 500 }),

  // Configuration
  config: jsonb('config').$type<Record<string, any>>().default({}),
  features: jsonb('features').$type<string[]>().default([]),

  // Deployment info
  deployment_platform: varchar('deployment_platform', { length: 100 }), // vercel, netlify, aws, etc.
  deployment_id: varchar('deployment_id', { length: 255 }),
  deployed_at: timestamp('deployed_at'),

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  leadIdx: index('prototypes_lead_id_idx').on(table.lead_id),
  statusIdx: index('prototypes_status_idx').on(table.status),
  createdByIdx: index('prototypes_created_by_idx').on(table.created_by),
}));

// ============================================
// ACTIVITIES TABLE
// ============================================
export const activities = pgTable('activities', {
  id: uuid('id').defaultRandom().primaryKey(),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  user_id: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  lead_id: uuid('lead_id').references(() => leads.id, { onDelete: 'cascade' }),
  prototype_id: uuid('prototype_id').references(() => prototypes.id, { onDelete: 'cascade' }),

  // Activity details
  type: varchar('type', { length: 100 }).notNull(), // email, call, meeting, note, status_change, etc.
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),

  // Activity metadata
  status: varchar('status', { length: 50 }), // completed, scheduled, cancelled
  priority: varchar('priority', { length: 20 }), // low, medium, high

  // Scheduling
  scheduled_at: timestamp('scheduled_at'),
  completed_at: timestamp('completed_at'),
  duration_minutes: integer('duration_minutes'),

  // Additional data
  participants: jsonb('participants').$type<Array<{
    user_id?: string;
    email?: string;
    name?: string;
  }>>().default([]),
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  leadIdx: index('activities_lead_id_idx').on(table.lead_id),
  userIdx: index('activities_user_id_idx').on(table.user_id),
  typeIdx: index('activities_type_idx').on(table.type),
  scheduledAtIdx: index('activities_scheduled_at_idx').on(table.scheduled_at),
}));

// ============================================
// CONVERSATIONS TABLE
// ============================================
export const conversations = pgTable('conversations', {
  id: uuid('id').defaultRandom().primaryKey(),
  lead_id: uuid('lead_id').references(() => leads.id, { onDelete: 'cascade' }),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),

  // Conversation details
  channel: varchar('channel', { length: 50 }).notNull(), // email, chat, phone, linkedin
  subject: varchar('subject', { length: 500 }),
  status: varchar('status', { length: 50 }).default('active').notNull(), // active, archived, closed

  // Participants
  participants: jsonb('participants').$type<Array<{
    user_id?: string;
    email?: string;
    name?: string;
    role?: string;
  }>>().default([]),

  // Threading
  thread_id: varchar('thread_id', { length: 255 }), // External thread ID (e.g., email thread)
  parent_conversation_id: uuid('parent_conversation_id').references((): AnyPgColumn => conversations.id),

  // AI analysis
  sentiment: varchar('sentiment', { length: 50 }), // positive, neutral, negative
  ai_summary: text('ai_summary'),
  ai_insights: jsonb('ai_insights').$type<{
    key_topics?: string[];
    action_items?: string[];
    sentiment_score?: number;
    [key: string]: any;
  }>().default({}),

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  last_message_at: timestamp('last_message_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  leadIdx: index('conversations_lead_id_idx').on(table.lead_id),
  channelIdx: index('conversations_channel_idx').on(table.channel),
  statusIdx: index('conversations_status_idx').on(table.status),
}));

// ============================================
// MESSAGES TABLE
// ============================================
export const messages = pgTable('messages', {
  id: uuid('id').defaultRandom().primaryKey(),
  conversation_id: uuid('conversation_id').references(() => conversations.id, { onDelete: 'cascade' }).notNull(),

  // Message details
  content: text('content').notNull(),
  content_type: varchar('content_type', { length: 50 }).default('text'), // text, html, markdown

  // Sender info
  sender_type: varchar('sender_type', { length: 50 }).notNull(), // user, lead, ai, system
  sender_id: uuid('sender_id'), // References users or leads
  sender_email: varchar('sender_email', { length: 255 }),
  sender_name: varchar('sender_name', { length: 255 }),

  // Message metadata
  is_ai_generated: boolean('is_ai_generated').default(false),
  ai_model: varchar('ai_model', { length: 100 }), // gpt-4, claude-3, etc.
  direction: varchar('direction', { length: 20 }), // inbound, outbound

  // Status
  status: varchar('status', { length: 50 }).default('sent'), // draft, sent, delivered, read, failed
  read_at: timestamp('read_at'),
  delivered_at: timestamp('delivered_at'),

  // Attachments
  attachments: jsonb('attachments').$type<Array<{
    name: string;
    url: string;
    type: string;
    size: number;
  }>>().default([]),

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  conversationIdx: index('messages_conversation_id_idx').on(table.conversation_id),
  senderTypeIdx: index('messages_sender_type_idx').on(table.sender_type),
  createdAtIdx: index('messages_created_at_idx').on(table.created_at),
}));

// ============================================
// EVENTS TABLE (Analytics & Tracking)
// ============================================
export const events = pgTable('events', {
  id: uuid('id').defaultRandom().primaryKey(),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  user_id: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  lead_id: uuid('lead_id').references(() => leads.id, { onDelete: 'set null' }),
  prototype_id: uuid('prototype_id').references(() => prototypes.id, { onDelete: 'set null' }),

  // Event details
  event_type: varchar('event_type', { length: 100 }).notNull(), // page_view, button_click, form_submit, etc.
  event_name: varchar('event_name', { length: 255 }).notNull(),

  // Event data
  properties: jsonb('properties').$type<Record<string, any>>().default({}),

  // Session info
  session_id: varchar('session_id', { length: 255 }),

  // Technical details
  user_agent: text('user_agent'),
  ip_address: varchar('ip_address', { length: 100 }),
  referrer: text('referrer'),
  url: text('url'),

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  eventTypeIdx: index('events_event_type_idx').on(table.event_type),
  leadIdx: index('events_lead_id_idx').on(table.lead_id),
  prototypeIdx: index('events_prototype_id_idx').on(table.prototype_id),
  createdAtIdx: index('events_created_at_idx').on(table.created_at),
  sessionIdx: index('events_session_id_idx').on(table.session_id),
}));

// ============================================
// API KEYS TABLE
// ============================================
export const apiKeys = pgTable('api_keys', {
  id: uuid('id').defaultRandom().primaryKey(),
  organization_id: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }).notNull(),
  created_by: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),

  // Key details
  name: varchar('name', { length: 255 }).notNull(),
  key_hash: varchar('key_hash', { length: 255 }).notNull(), // Hashed API key
  key_prefix: varchar('key_prefix', { length: 20 }).notNull(), // First few characters for identification

  // Permissions
  scopes: jsonb('scopes').$type<string[]>().default([]), // e.g., ['leads:read', 'leads:write', 'prototypes:deploy']

  // Status
  is_active: boolean('is_active').default(true),
  last_used_at: timestamp('last_used_at'),
  expires_at: timestamp('expires_at'),

  // Rate limiting
  rate_limit: integer('rate_limit').default(1000), // Requests per hour

  // Additional data
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  keyHashIdx: uniqueIndex('api_keys_key_hash_idx').on(table.key_hash),
  orgIdx: index('api_keys_organization_id_idx').on(table.organization_id),
  isActiveIdx: index('api_keys_is_active_idx').on(table.is_active),
}));

// ============================================
// RELATIONS
// ============================================

export const organizationsRelations = relations(organizations, ({ many }) => ({
  users: many(users),
  leads: many(leads),
  prototypes: many(prototypes),
  activities: many(activities),
  conversations: many(conversations),
  events: many(events),
  apiKeys: many(apiKeys),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [users.organization_id],
    references: [organizations.id],
  }),
  leadsCreated: many(leads, { relationName: 'user_leads' }),
  leadsAssigned: many(leads, { relationName: 'assigned_leads' }),
  prototypes: many(prototypes),
  activities: many(activities),
  apiKeys: many(apiKeys),
}));

export const leadsRelations = relations(leads, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [leads.organization_id],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [leads.user_id],
    references: [users.id],
    relationName: 'user_leads',
  }),
  assignedTo: one(users, {
    fields: [leads.assigned_to],
    references: [users.id],
    relationName: 'assigned_leads',
  }),
  prototypes: many(prototypes),
  activities: many(activities),
  conversations: many(conversations),
  events: many(events),
}));

export const prototypesRelations = relations(prototypes, ({ one, many }) => ({
  lead: one(leads, {
    fields: [prototypes.lead_id],
    references: [leads.id],
  }),
  organization: one(organizations, {
    fields: [prototypes.organization_id],
    references: [organizations.id],
  }),
  createdBy: one(users, {
    fields: [prototypes.created_by],
    references: [users.id],
  }),
  activities: many(activities),
  events: many(events),
}));

export const activitiesRelations = relations(activities, ({ one }) => ({
  organization: one(organizations, {
    fields: [activities.organization_id],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [activities.user_id],
    references: [users.id],
  }),
  lead: one(leads, {
    fields: [activities.lead_id],
    references: [leads.id],
  }),
  prototype: one(prototypes, {
    fields: [activities.prototype_id],
    references: [prototypes.id],
  }),
}));

export const conversationsRelations = relations(conversations, ({ one, many }) => ({
  lead: one(leads, {
    fields: [conversations.lead_id],
    references: [leads.id],
  }),
  organization: one(organizations, {
    fields: [conversations.organization_id],
    references: [organizations.id],
  }),
  messages: many(messages),
  parentConversation: one(conversations, {
    fields: [conversations.parent_conversation_id],
    references: [conversations.id],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  conversation: one(conversations, {
    fields: [messages.conversation_id],
    references: [conversations.id],
  }),
}));

export const eventsRelations = relations(events, ({ one }) => ({
  organization: one(organizations, {
    fields: [events.organization_id],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [events.user_id],
    references: [users.id],
  }),
  lead: one(leads, {
    fields: [events.lead_id],
    references: [leads.id],
  }),
  prototype: one(prototypes, {
    fields: [events.prototype_id],
    references: [prototypes.id],
  }),
}));

export const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  organization: one(organizations, {
    fields: [apiKeys.organization_id],
    references: [organizations.id],
  }),
  createdBy: one(users, {
    fields: [apiKeys.created_by],
    references: [users.id],
  }),
}));

// ============================================
// TYPE EXPORTS
// ============================================

export type Organization = typeof organizations.$inferSelect;
export type NewOrganization = typeof organizations.$inferInsert;

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;

export type Prototype = typeof prototypes.$inferSelect;
export type NewPrototype = typeof prototypes.$inferInsert;

export type Activity = typeof activities.$inferSelect;
export type NewActivity = typeof activities.$inferInsert;

export type Conversation = typeof conversations.$inferSelect;
export type NewConversation = typeof conversations.$inferInsert;

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;

export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;

export type ApiKey = typeof apiKeys.$inferSelect;
export type NewApiKey = typeof apiKeys.$inferInsert;
