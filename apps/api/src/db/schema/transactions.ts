import {
  date,
  index,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { categories } from "./categories";
import { user } from "./user";

export const transactionTypeEnum = pgEnum("transaction_type", [
  "expense",
  "income",
]);

export const transactions = pgTable(
  "transactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    type: transactionTypeEnum("type").notNull(),
    // Rupiah amounts; always positive, the `type` says which direction.
    amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
    note: text("note").default("").notNull(),
    transactionDate: date("transaction_date", { mode: "string" }).notNull(),
    // Idempotency key from the device: unique per account, so retries never
    // save the same transaction twice.
    clientId: varchar("client_id", { length: 64 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("transactions_user_date_idx").on(
      table.userId,
      table.transactionDate.desc(),
      table.createdAt.desc(),
    ),
    index("transactions_user_category_idx").on(
      table.userId,
      table.categoryId,
    ),
    uniqueIndex("transactions_user_client_idx").on(
      table.userId,
      table.clientId,
    ),
  ],
);
