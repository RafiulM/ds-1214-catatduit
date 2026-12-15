import { and, asc, eq, isNull, or } from "drizzle-orm";
import { db } from "../db";
import { categories } from "../db/schema";

// Default categories have userId = NULL; a user also sees their own rows.
const fields = {
  id: categories.id,
  name: categories.name,
  type: categories.type,
  icon: categories.icon,
  color: categories.color,
  isDefault: categories.isDefault,
};

function usable(userId: string, id?: string) {
  const conditions = [
    eq(categories.isArchived, false),
    or(isNull(categories.userId), eq(categories.userId, userId)),
  ];
  if (id) conditions.push(eq(categories.id, id));
  return and(...conditions);
}

export async function listCategories(userId: string) {
  return db
    .select(fields)
    .from(categories)
    .where(usable(userId))
    .orderBy(asc(categories.type), asc(categories.sortOrder), asc(categories.name));
}

export async function findUsableCategory(userId: string, id: string) {
  const [category] = await db
    .select(fields)
    .from(categories)
    .where(usable(userId, id))
    .limit(1);
  return category;
}
