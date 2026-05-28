export type NotificationData = {
  orderId?: number;
  adId?: number;
  [key: string]: unknown;
};

export type Notification = {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: NotificationData | null;
};

export type NotificationsListProps = {
  notifications: Notification[];
  unreadCount: number;
};
