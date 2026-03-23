import { pgTable, text, timestamp, bigint, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sendItemsTable = pgTable("send_items", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  isText: boolean("is_text").notNull().default(false),
  text: text("text"),
  salt: text("salt").notNull(),
  size: bigint("size", { mode: "number" }).notNull().default(0),
  chunks: integer("chunks").notNull().default(1),
  downloads: integer("downloads").notNull().default(1),
  downloadsUsed: integer("downloads_used").notNull().default(0),
  expiration: timestamp("expiration", { withTimezone: true }).notNull(),
  hasPassword: boolean("has_password").notNull().default(false),
  passwordHash: text("password_hash"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSendItemSchema = createInsertSchema(sendItemsTable).omit({ createdAt: true, downloadsUsed: true });
export type InsertSendItem = z.infer<typeof insertSendItemSchema>;
export type SendItem = typeof sendItemsTable.$inferSelect;
