import { MessageSquareText, BellRing } from 'lucide-react';
import { AccountType, Routs } from '@/constants/enums';
import Link from '@/components/link';
import { auth } from '@/lib/auth';
import { NotificationService } from '@/lib/services/notification.service';

export default async function HeaderIcons() {
  const session = await auth();

  let unreadCount = 0;
  if (session?.user?.id) {
    try {
      unreadCount = await NotificationService.getUnreadCount(
        parseInt(session.user.id),
      );
    } catch {}
  }

  return (
    <div className="flex items-center gap-4">
      <Link href={Routs.MESSAGES}>
        <div className="rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <MessageSquareText
            size={18}
            strokeWidth={1.5}
            className="text-primary/80"
          />
        </div>
      </Link>

      <Link
        href={`${session?.user?.accountType === AccountType.CUSTOMER ? Routs.CUSTOMER_DASHBOARD : Routs.WORKER_DASHBOARD}/${Routs.PROFILE}/${Routs.NOTIFICATIONS}`}
      >
        <div className="relative rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <BellRing size={18} strokeWidth={1.5} className="text-primary/80" />

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-accent text-white text-[10px] font-bold rounded-full border-2 border-background flex items-center justify-center px-0.5">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
