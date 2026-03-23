import { pgTable, text, timestamp, bigint, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const vaultFoldersTable = pgTable("vault_folders", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  parentId: text("parent_id"),
  protectedKey: text("protected_key").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const vaultFilesTable = pgTable("vault_files", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  size: bigint("size", { mode: "number" }).notNull().default(0),
  chunks: integer("chunks").notNull().default(1),
  folderId: text("folder_id"),
  protectedKey: text("protected_key").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVaultFolderSchema = createInsertSchema(vaultFoldersTable).omit({ createdAt: true });
export type InsertVaultFolder = z.infer<typeof insertVaultFolderSchema>;
export type VaultFolder = typeof vaultFoldersTable.$inferSelect;

export const insertVaultFileSchema = createInsertSchema(vaultFilesTable).omit({ createdAt: true });
export type InsertVaultFile = z.infer<typeof insertVaultFileSchema>;
export type VaultFile = typeof vaultFilesTable.$inferSelect;
