import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getMyNotificationsAction } from '@/lib/actions/notification';
import NotificationsList from '@/components/profile/notifications-list';

export default async function NotificationsPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const result = await getMyNotificationsAction({ limit: 50 });

  const data = result.data as
    | { notifications: any[]; unreadCount: number }
    | undefined;

  const notifications = result.success ? (data?.notifications ?? []) : [];
  const unreadCount = result.success ? (data?.unreadCount ?? 0) : 0;

  return (
    <NotificationsList
      notifications={notifications}
      unreadCount={unreadCount}
    />
  );
}
