import { pgTable, text, timestamp, bigint } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const usersTable = pgTable("users", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull().unique(),
  loginKeyHash: text("login_key_hash").notNull(),
  publicKey: text("public_key").notNull(),
  protectedPrivateKey: text("protected_private_key").notNull(),
  protectedVaultKey: text("protected_vault_key").notNull(),
  passwordHint: text("password_hint"),
  storageUsed: bigint("storage_used", { mode: "number" }).notNull().default(0),
  storageAvailable: bigint("storage_available", { mode: "number" }).notNull().default(21474836480), // 20GB default
  sendUsed: bigint("send_used", { mode: "number" }).notNull().default(0),
  sendAvailable: bigint("send_available", { mode: "number" }).notNull().default(104857600), // 100MB default
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ createdAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;
