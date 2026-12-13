import { db } from "@/db";
import { notifications } from "@/db/schema";

export type NotificationType =
  | "inquiry"
  | "partnership"
  | "investment"
  | "content"
  | "security"
  | "system";

export async function createNotification(input: {
  type: NotificationType;
  title: string;
  message: string;
  linkTab?: string;
  entityId?: number | null;
}): Promise<void> {
  try {
    await db.insert(notifications).values({
      type: input.type,
      title: input.title,
      message: input.message,
      linkTab: input.linkTab ?? "overview",
      entityId: input.entityId ?? null,
      isRead: false,
    });
  } catch (err) {
    console.error("Failed to create notification:", err);
  }
}
