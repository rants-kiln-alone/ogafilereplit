import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const passFoldersTable = pgTable("pass_folders", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  parentId: text("parent_id"),
  protectedKey: text("protected_key").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const passEntriesTable = pgTable("pass_entries", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  encryptedData: text("encrypted_data").notNull(),
  protectedKey: text("protected_key").notNull(),
  folderId: text("folder_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertPassFolderSchema = createInsertSchema(passFoldersTable).omit({ createdAt: true });
export type InsertPassFolder = z.infer<typeof insertPassFolderSchema>;
export type PassFolder = typeof passFoldersTable.$inferSelect;

export const insertPassEntrySchema = createInsertSchema(passEntriesTable).omit({ createdAt: true, updatedAt: true });
export type InsertPassEntry = z.infer<typeof insertPassEntrySchema>;
export type PassEntry = typeof passEntriesTable.$inferSelect;
