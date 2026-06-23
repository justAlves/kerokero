import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { ulid } from "ulidx";

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey().$defaultFn(() => ulid()),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export type Verification = typeof verification.$inferSelect;
