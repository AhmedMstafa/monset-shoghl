'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BellOff,
  Loader2,
  Trash2,
  ChevronLeft,
  CheckCheck,
  Clock,
} from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import { toast } from 'sonner';
import {
  markNotificationAsReadAction,
  markAllNotificationsAsReadAction,
  deleteNotificationAction,
} from '@/lib/actions/notification';

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any> | null;
}

interface NotificationsListProps {
  notifications: Notification[];
  unreadCount: number;
}

function getNotificationLink(
  type: string,
  data?: Record<string, any> | null,
): string | null {
  if (!data) return null;
  switch (type) {
    case 'PROPOSAL_SUBMITTED':
    case 'PROPOSAL_ACCEPTED':
    case 'PROPOSAL_REJECTED':
      return data.orderId ? `/customer-dashboard/orders/${data.orderId}` : null;
    case 'ORDER_CREATED':
      return data.orderId ? `/customer-dashboard/orders/${data.orderId}` : null;
    case 'AD_APPROVED':
    case 'AD_REJECTED':
      return data.adId ? `/ads/${data.adId}` : null;
    case 'REVIEW_RECEIVED':
      return data.orderId ? `/worker-dashboard/orders/${data.orderId}` : null;
    case 'PAYMENT_SUCCEEDED':
    case 'PAYMENT_FAILED':
      return data.orderId ? `/customer-dashboard/orders/${data.orderId}` : null;
    default:
      return null;
  }
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    ORDER_CREATED: 'طلب جديد',
    PROPOSAL_SUBMITTED: 'عرض جديد',
    PROPOSAL_ACCEPTED: 'قبول عرض',
    PROPOSAL_REJECTED: 'رفض عرض',
    PAYMENT_SUCCEEDED: 'دفع ناجح',
    PAYMENT_FAILED: 'فشل الدفع',
    MESSAGE_RECEIVED: 'رسالة',
    REVIEW_RECEIVED: 'تقييم',
    AD_APPROVED: 'إعلان',
    AD_REJECTED: 'إعلان',
    SYSTEM_ANNOUNCEMENT: 'إشعار',
  };
  return labels[type] ?? 'إشعار';
}

function getTypeDot(type: string): string {
  if (
    type.includes('ACCEPTED') ||
    type.includes('SUCCEEDED') ||
    type === 'REVIEW_RECEIVED'
  )
    return 'bg-green-500';
  if (type.includes('REJECTED') || type.includes('FAILED')) return 'bg-red-400';
  if (type === 'PROPOSAL_SUBMITTED' || type === 'ORDER_CREATED')
    return 'bg-[#26aba4]';
  return 'bg-slate-400';
}

export default function NotificationsList({
  notifications: initialNotifications,
  unreadCount: initialUnreadCount,
}: NotificationsListProps) {
  const router = useRouter();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [unreadCount, setUnreadCount] = useState(initialUnreadCount);
  const [isPendingAll, startAllTransition] = useTransition();

  async function handleRead(notification: Notification) {
    const link = getNotificationLink(notification.type, notification.data);

    if (!notification.isRead) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id ? { ...n, isRead: true } : n,
        ),
      );
      setUnreadCount((c) => Math.max(0, c - 1));
      await markNotificationAsReadAction(notification.id);
    }

    if (link) router.push(link);
  }

  function handleMarkAll() {
    startAllTransition(async () => {
      const result = await markAllNotificationsAsReadAction();
      if (result.success) {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        setUnreadCount(0);
        toast.success('تم تحديد الكل كمقروء');
      } else {
        toast.error(result.message ?? 'حدث خطأ');
      }
    });
  }

  async function handleDelete(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    await deleteNotificationAction(id);
  }

  return (
    <div className="space-y-4" dir="rtl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-slate-700 text-sm">الإشعارات</h2>
          {unreadCount > 0 && (
            <span className="bg-[#26aba4] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            disabled={isPendingAll}
            onClick={handleMarkAll}
            className="text-[#26aba4] hover:bg-[#e6f7f6] rounded-xl text-xs gap-1.5"
          >
            {isPendingAll ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <CheckCheck size={13} />
            )}
            تحديد الكل كمقروء
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 gap-3 text-slate-400">
          <BellOff size={40} strokeWidth={1.2} />
          <p className="text-sm">لاتوجد إشعارات</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const link = getNotificationLink(
              notification.type,
              notification.data,
            );
            const dotColor = getTypeDot(notification.type);
            const label = getTypeLabel(notification.type);

            return (
              <Card
                key={notification.id}
                onClick={() => handleRead(notification)}
                className={cn(
                  'border-none shadow-sm rounded-2xl cursor-pointer transition-all hover:shadow-md',
                  !notification.isRead ? 'bg-[#f0f9f9]' : 'bg-white',
                )}
              >
                <div className="p-4 flex items-start gap-3">
                  <div className="mt-1.5 shrink-0">
                    <span
                      className={cn('w-2 h-2 rounded-full block', dotColor)}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                        {label}
                      </span>
                      {!notification.isRead && (
                        <span className="text-[10px] text-[#26aba4] font-bold">
                          جديد
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-slate-700 leading-snug">
                      {notification.title}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
                      <Clock size={10} />
                      {timeAgo(notification.createdAt)}
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-2 shrink-0">
                    {link && (
                      <ChevronLeft size={16} className="text-slate-300" />
                    )}
                    <button
                      type="button"
                      onClick={(e) => handleDelete(e, notification.id)}
                      className="text-slate-300 hover:text-red-400 transition-colors p-1"
                      title="حذف"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
