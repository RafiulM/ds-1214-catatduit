import { eq } from "drizzle-orm";
import type { PreferencesDto } from "@starter/shared/types";
import type { UpdatePreferencesInput } from "@starter/shared/validators/finance";
import { db } from "../db";
import { userPreferences } from "../db/schema";

export async function getPreferences(userId: string): Promise<PreferencesDto> {
  await db
    .insert(userPreferences)
    .values({ userId })
    .onConflictDoNothing({ target: userPreferences.userId });
  const [row] = await db
    .select({ reminderEnabled: userPreferences.reminderEnabled })
    .from(userPreferences)
    .where(eq(userPreferences.userId, userId))
    .limit(1);
  return { reminderEnabled: row?.reminderEnabled ?? true };
}

export async function updatePreferences(
  userId: string,
  input: UpdatePreferencesInput,
): Promise<PreferencesDto> {
  await db
    .insert(userPreferences)
    .values({ userId, reminderEnabled: input.reminderEnabled })
    .onConflictDoUpdate({
      target: userPreferences.userId,
      set: { reminderEnabled: input.reminderEnabled, updatedAt: new Date() },
    });
  return { reminderEnabled: input.reminderEnabled };
}
