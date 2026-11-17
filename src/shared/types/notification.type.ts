export type NotificationCategory = "finance" | "project" | "agent" | "product" | "partner";

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  titleVi: string;
  titleEn: string;
  messageVi: string;
  messageEn: string;
  unitVi: string;
  unitEn: string;
  timeAgoVi: string;
  timeAgoEn: string;
  targetHref: string;
  isRead: boolean;
}

export interface NotificationListPayload {
  items: NotificationItem[];
  unreadCount: number;
}
