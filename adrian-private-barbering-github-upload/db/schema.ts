import { sql } from "drizzle-orm";
import { boolean, integer, jsonb, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const users = pgTable("users", {
  id: text("id").primaryKey(), email: text("email").notNull(), role: text("role").notNull(), ...timestamps,
}, (table) => [uniqueIndex("users_email_idx").on(table.email)]);
export const barbers = pgTable("barbers", {
  id: text("id").primaryKey(), userId: text("user_id").notNull().references(() => users.id), displayName: text("display_name").notNull(), timezone: text("timezone").notNull().default("America/New_York"), active: boolean("active").notNull().default(true), ...timestamps,
});
export const staff = pgTable("staff", {
  id: text("id").primaryKey(), userId: text("user_id").notNull().references(() => users.id), barberId: text("barber_id").notNull().references(() => barbers.id), permissions: jsonb("permissions"), active: boolean("active").notNull().default(false), ...timestamps,
});
export const clients = pgTable("clients", {
  id: text("id").primaryKey(), name: text("name").notNull(), email: text("email").notNull(), phone: text("phone").notNull(), preferredServiceId: text("preferred_service_id"), internalNotes: text("internal_notes"), status: text("status").notNull().default("active"), ...timestamps,
});
export const services = pgTable("services", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), name: text("name").notNull(), description: text("description").notNull(), priceCents: integer("price_cents").notNull(), durationMinutes: integer("duration_minutes").notNull(), prepMinutes: integer("prep_minutes").notNull().default(0), cleanupMinutes: integer("cleanup_minutes").notNull().default(0), imageUrl: text("image_url"), active: boolean("active").notNull().default(true), manualApproval: boolean("manual_approval").notNull().default(true), depositFuture: boolean("deposit_future").notNull().default(false), ...timestamps,
});
export const appointmentRequests = pgTable("appointment_requests", {
  id: text("id").primaryKey(), requestNumber: text("request_number").notNull().unique(), clientId: text("client_id").notNull().references(() => clients.id), barberId: text("barber_id").notNull().references(() => barbers.id), serviceId: text("service_id").notNull().references(() => services.id), requestedStartUtc: timestamp("requested_start_utc", { withTimezone: true }).notNull(), requestedEndUtc: timestamp("requested_end_utc", { withTimezone: true }).notNull(), timezone: text("timezone").notNull(), status: text("status").notNull().default("Pending Approval"), clientNotes: text("client_notes"), barberNotes: text("barber_notes"), denialReason: text("denial_reason"), alternateOptions: jsonb("alternate_options"), approvedAt: timestamp("approved_at", { withTimezone: true }), approvedBy: text("approved_by"), cancellationInfo: jsonb("cancellation_info"), ...timestamps,
});
export const appointments = pgTable("appointments", {
  id: text("id").primaryKey(), requestId: text("request_id").notNull().unique().references(() => appointmentRequests.id), startUtc: timestamp("start_utc", { withTimezone: true }).notNull(), endUtc: timestamp("end_utc", { withTimezone: true }).notNull(), status: text("status").notNull().default("Confirmed"), externalCalendarEventId: text("external_calendar_event_id"), ...timestamps,
});
export const availabilityRules = pgTable("availability_rules", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), ruleType: text("rule_type").notNull(), dayOfWeek: integer("day_of_week"), startTime: text("start_time"), endTime: text("end_time"), config: jsonb("config"), active: boolean("active").notNull().default(true), ...timestamps,
});
export const blockedDates = pgTable("blocked_dates", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), startUtc: timestamp("start_utc", { withTimezone: true }).notNull(), endUtc: timestamp("end_utc", { withTimezone: true }).notNull(), reason: text("reason"), recurringRule: text("recurring_rule"), ...timestamps,
});
export const calendarConnections = pgTable("calendar_connections", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), provider: text("provider").notNull(), encryptedCredentials: text("encrypted_credentials"), requestCalendarId: text("request_calendar_id"), confirmedCalendarId: text("confirmed_calendar_id"), syncPendingRequests: boolean("sync_pending_requests").notNull().default(true), pendingEventsBlockTime: boolean("pending_events_block_time").notNull().default(false), inviteClientOnApproval: boolean("invite_client_on_approval").notNull().default(false), icsTokenHash: text("ics_token_hash"), tokenRevokedAt: timestamp("token_revoked_at", { withTimezone: true }), ...timestamps,
});
export const calendarEvents = pgTable("calendar_events", {
  id: text("id").primaryKey(), appointmentId: text("appointment_id").references(() => appointments.id), requestId: text("request_id").references(() => appointmentRequests.id), calendarType: text("calendar_type").notNull(), providerEventId: text("provider_event_id"), syncStatus: text("sync_status").notNull(), lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }), ...timestamps,
});
export const statusHistory = pgTable("appointment_status_history", {
  id: text("id").primaryKey(), requestId: text("request_id").notNull().references(() => appointmentRequests.id), fromStatus: text("from_status"), toStatus: text("to_status").notNull(), changedBy: text("changed_by"), reason: text("reason"), createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const notifications = pgTable("notifications", {
  id: text("id").primaryKey(), requestId: text("request_id").references(() => appointmentRequests.id), channel: text("channel").notNull().default("email"), templateKey: text("template_key").notNull(), recipient: text("recipient").notNull(), status: text("status").notNull().default("queued"), providerId: text("provider_id"), sentAt: timestamp("sent_at", { withTimezone: true }), ...timestamps,
});
export const notificationTemplates = pgTable("notification_templates", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), key: text("key").notNull(), subject: text("subject").notNull(), body: text("body").notNull(), enabled: boolean("enabled").notNull().default(true), ...timestamps,
});
export const temporaryHolds = pgTable("temporary_holds", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().references(() => barbers.id), requestId: text("request_id").references(() => appointmentRequests.id), startUtc: timestamp("start_utc", { withTimezone: true }).notNull(), endUtc: timestamp("end_utc", { withTimezone: true }).notNull(), expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(), releasedAt: timestamp("released_at", { withTimezone: true }), ...timestamps,
});
export const barberSettings = pgTable("barber_settings", {
  id: text("id").primaryKey(), barberId: text("barber_id").notNull().unique().references(() => barbers.id), pendingBehavior: text("pending_behavior").notNull().default("block"), holdMinutes: integer("hold_minutes").notNull().default(30), minAdvanceMinutes: integer("min_advance_minutes").notNull().default(120), maxAdvanceDays: integer("max_advance_days").notNull().default(60), maxAppointmentsPerDay: integer("max_appointments_per_day").notNull().default(12), businessInfo: jsonb("business_info"), notificationPrefs: jsonb("notification_prefs"), ...timestamps,
});
export const auditLogs = pgTable("audit_logs", {
  id: text("id").primaryKey(), actorId: text("actor_id"), action: text("action").notNull(), entityType: text("entity_type").notNull(), entityId: text("entity_id").notNull(), metadata: jsonb("metadata"), createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`CURRENT_TIMESTAMP`),
});
