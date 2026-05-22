'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import dictionary from '@/dictionaries/ar.json';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  AlertTriangle,
  Pencil,
  PackageCheck,
  Loader2,
  InboxIcon,
  Star,
  Eye,
  CreditCard,
} from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface RequiredSkill {
  skill?: { name: string } | null;
  subSkill?: { name: string } | null;
}

interface Order {
  id: number;
  title: string;
  description: string;
  budget?: number | null;
  expectedDuration?: string | null;
  status: string;
  createdAt: string;
  customerId: number;
  requiredSkills?: RequiredSkill[];
  proposals?: { id: number }[];
  delivery?: { id: number } | null;
  payments?: { status: string } | null;
  acceptedProposal?: {
    worker: {
      firstName: string;
      lastName: string;
      jobTitle?: string | null;
      ratingQuality?: number;
      user?: { image?: string | null };
    };
  } | null;
  customer?: { city?: string | null; country?: string | null };
}

interface Props {
  orders: {
    inProgress: Order[];
    open: Order[];
    closed: Order[];
  };
}

const t = dictionary.customerOrdersTabs as any;

const TABS = [
  { id: 'inProgress', label: t.tabLabels.inProgress },
  { id: 'open', label: t.tabLabels.open },
  { id: 'closed', label: t.tabLabels.closed },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function CustomerOrdersTabs({ orders }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('inProgress');
  const current: Order[] = orders[activeTab];

  return (
    <div className="space-y-0 animate-in fade-in duration-300" dir="rtl">
      <div className="flex bg-white rounded-2xl shadow-sm overflow-hidden mb-5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 py-4 text-sm font-medium transition-all relative',
              activeTab === tab.id
                ? 'text-[#004261]'
                : 'text-slate-400 hover:text-slate-600',
            )}
          >
            {tab.label}
            {orders[tab.id].length > 0 && (
              <span
                className={cn(
                  'mr-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold',
                  activeTab === tab.id
                    ? 'bg-[#00b2a9] text-white'
                    : 'bg-slate-100 text-slate-400',
                )}
              >
                {orders[tab.id].length}
              </span>
            )}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-[#00b2a9]" />
            )}
          </button>
        ))}
      </div>

      {current.length === 0 ? (
        <EmptyState tab={activeTab} />
      ) : (
        <div className="space-y-4">
          {current.map((order) =>
            activeTab === 'open' ? (
              <OpenOrderCard key={order.id} order={order} />
            ) : activeTab === 'inProgress' ? (
              <InProgressCard key={order.id} order={order} />
            ) : (
              <ClosedOrderCard key={order.id} order={order} />
            ),
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState({ tab }: { tab: TabId }) {
  const msg: Record<TabId, string> = {
    inProgress: t.emptyStates.inProgress,
    open: t.emptyStates.open,
    closed: t.emptyStates.closed,
  };
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
      <InboxIcon size={40} strokeWidth={1.2} />
      <p className="text-sm">{msg[tab]}</p>
    </div>
  );
}

function OrderMeta({ order }: { order: Order }) {
  const skills = order.requiredSkills
    ?.map((s) => s.subSkill?.name ?? s.skill?.name)
    .filter(Boolean)
    .join(' ، ');

  const location = [order.customer?.city, order.customer?.country]
    .filter(Boolean)
    .join('، ');

  return (
    <div className="space-y-2">
      <p className="font-semibold text-slate-800 text-sm">{order.title}</p>
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
        {order.description}
      </p>
      <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
        {skills && <span className="text-xs text-slate-400">{skills}</span>}
        <div className="flex items-center gap-4 text-xs text-slate-400 mr-auto">
          {location && (
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {timeAgo(order.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}

function InProgressCard({ order }: { order: Order }) {
  const router = useRouter();
  const w = order.acceptedProposal?.worker;
  const alreadyPaid = order.payments?.status === 'SUCCEEDED';
  const hasDelivery = !!order.delivery;

  return (
    <Card className="border-none shadow-sm rounded-2xl">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="text-[#00b2a9] font-semibold text-sm">
            {t.tabLabels.inProgress}
          </span>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-400 shrink-0" />
              {order.expectedDuration ?? '—'}
            </span>
            <span className="flex items-center gap-1.5">
              <DollarSign size={14} className="text-slate-400 shrink-0" />
              {order.budget ? `${order.budget} ${t.currency}` : '—'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* زرار عرض الأوردر */}
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                router.push(`/customer-dashboard/orders/${order.id}`)
              }
              className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl px-4 gap-1.5"
            >
              <Eye size={13} />
              {t.viewOrder}
            </Button>

            {/* زرار الدفع — بيظهر بس لو في تسليم ولم يتدفع */}
            {hasDelivery && !alreadyPaid && (
              <Button
                size="sm"
                onClick={() =>
                  router.push(`/customer-dashboard/orders/${order.id}/payment`)
                }
                className="bg-[#00b2a9] hover:bg-[#009e96] text-white rounded-xl px-5 gap-1.5"
              >
                <CreditCard size={14} />
                {t.payNow}
              </Button>
            )}

            {/* badge لو اتدفع */}
            {alreadyPaid && (
              <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-xl">
                <PackageCheck size={13} />
                {t.paid}
              </span>
            )}

            {/* لو مفيش تسليم لسه */}
            {!hasDelivery && !alreadyPaid && (
              <span className="flex items-center gap-1 text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl">
                <Loader2 size={13} className="animate-spin" />
                {t.awaitingDelivery}
              </span>
            )}
          </div>
        </div>

        <OrderMeta order={order} />

        {w && (
          <div className="flex items-center gap-3 mt-2 p-3 bg-slate-50 rounded-xl">
            <Avatar className="w-10 h-10 shrink-0">
              <AvatarImage src={w.user?.image ?? ''} />
              <AvatarFallback className="bg-[#e6f7f6] text-[#26aba4] text-xs font-bold">
                {w.firstName[0]}
                {w.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-700 truncate">
                {w.firstName} {w.lastName}
              </p>
              {w.jobTitle && (
                <p className="text-xs text-slate-400 truncate">{w.jobTitle}</p>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              {order.acceptedProposal?.worker?.ratingQuality?.toFixed(1) ?? '—'}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

function OpenOrderCard({ order }: { order: Order }) {
  const router = useRouter();
  const proposalsCount = order.proposals?.length ?? 0;

  return (
    <Card className="border-none shadow-sm rounded-2xl">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="text-amber-500 font-semibold text-sm">
            {t.tabLabels.open}
          </span>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-400" />
              {order.expectedDuration ?? '—'}
            </span>
            <span className="flex items-center gap-1.5">
              <DollarSign size={14} className="text-slate-400" />
              {order.budget ? `${order.budget} ${t.currency}` : '—'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              onClick={() =>
                router.push(
                  `/customer-dashboard/profile/orders/${order.id}/edit`,
                )
              }
              variant="outline"
              className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl px-4 gap-1.5"
            >
              <Pencil size={13} />
              {t.edit}
            </Button>
            <Button
              size="sm"
              onClick={() =>
                router.push(`/customer-dashboard/orders/${order.id}`)
              }
              className="bg-[#00b2a9] hover:bg-[#009e96] text-white rounded-xl px-4 gap-1.5"
            >
              <Eye size={13} />
              {proposalsCount > 0
                ? `${proposalsCount} ${t.offersWaitingReview}`
                : t.details}
            </Button>
          </div>
        </div>

        <OrderMeta order={order} />

        {proposalsCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            {proposalsCount} {t.offersWaitingReview}
          </div>
        )}
      </div>
    </Card>
  );
}

function ClosedOrderCard({ order }: { order: Order }) {
  const alreadyPaid = order.payments?.status === 'SUCCEEDED';

  return (
    <Card className="border-none shadow-sm rounded-2xl opacity-80">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-semibold text-sm">
              {t.tabLabels.closed}
            </span>
            {alreadyPaid && (
              <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                <PackageCheck size={12} />
                {t.paid}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-400" />
              {order.expectedDuration ?? '—'}
            </span>
            <span className="flex items-center gap-1.5">
              <DollarSign size={14} className="text-slate-400" />
              {order.budget ? `${order.budget} ${t.currency}` : '—'}
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="border-slate-200 text-slate-500 hover:bg-slate-50 rounded-xl px-5 shrink-0 gap-1.5"
          >
            <AlertTriangle size={14} className="text-slate-400" />
            {t.report}
          </Button>
        </div>
        <OrderMeta order={order} />
      </div>
    </Card>
  );
}
