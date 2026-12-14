import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const weddingRsvps = pgTable("wedding_rsvps", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  attendance: text("attendance").notNull(),
  guestCount: integer("guest_count").notNull(),
  message: text("message").notNull().default(""),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
});
