import { MessageSquareText, BellRing } from 'lucide-react';
import { AccountType, Routs } from '@/constants/enums';
import Link from '@/components/link';
import { auth } from '@/lib/auth';
import { NotificationService } from '@/lib/services/notification.service';
import { getUnreadCount } from '@/lib/services/message.service';

export default async function HeaderIcons() {
  const session = await auth();

  let unreadNotifications = 0;
  let unreadMessages = 0;

  if (session?.user?.id) {
    const userId = parseInt(session.user.id);
    try {
      [unreadNotifications, unreadMessages] = await Promise.all([
        NotificationService.getUnreadCount(userId),
        getUnreadCount(userId),
      ]);
    } catch {}
  }

  return (
    <div className="flex items-center gap-4">
      {/* Messages Icon */}
      <Link href={Routs.MESSAGES}>
        <div className="relative rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <MessageSquareText
            size={18}
            strokeWidth={1.5}
            className="text-primary/80"
          />
          {unreadMessages > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-accent text-white text-[10px] font-bold rounded-full border-2 border-background flex items-center justify-center px-0.5">
              {unreadMessages > 99 ? '99+' : unreadMessages}
            </span>
          )}
        </div>
      </Link>

      {/* Notifications Icon */}
      <Link
        href={`${session?.user?.accountType === AccountType.CUSTOMER ? Routs.CUSTOMER_DASHBOARD : Routs.WORKER_DASHBOARD}/${Routs.PROFILE}/${Routs.NOTIFICATIONS}`}
      >
        <div className="relative rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <BellRing size={18} strokeWidth={1.5} className="text-primary/80" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-accent text-white text-[10px] font-bold rounded-full border-2 border-background flex items-center justify-center px-0.5">
              {unreadNotifications > 99 ? '99+' : unreadNotifications}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
