'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import dictionary from '@/dictionaries/ar.json';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  InboxIcon,
  Loader2,
  XCircle,
  PackageCheck,
  Eye,
} from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import { cancelProposalAction } from '@/lib/actions/proposal';

interface CustomerSnippet {
  firstName: string;
  lastName: string;
  city?: string | null;
  country?: string | null;
  user?: { image?: string | null };
}

interface ProposalWithOrder {
  id: number;
  price: number;
  duration: string;
  description: string;
  status: string;
  createdAt: string;
  order: {
    id: number;
    title: string;
    description: string;
    budget?: number | null;
    expectedDuration?: string | null;
    status: string;
    delivery?: { id: number } | null;
    requiredSkills?: {
      skill?: { name: string } | null;
      subSkill?: { name: string } | null;
    }[];
    customer?: CustomerSnippet;
  };
}

interface Props {
  proposals: {
    inProgress: ProposalWithOrder[];
    pending: ProposalWithOrder[];
    closed: ProposalWithOrder[];
  };
}

const t = dictionary.workerProposalsTabs;

const TABS = [
  { id: 'inProgress', label: t.tabLabels.inProgress },
  { id: 'pending', label: t.tabLabels.pending },
  { id: 'closed', label: t.tabLabels.closed },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function WorkerProposalsTabs({ proposals }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('inProgress');
  const current = proposals[activeTab];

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
            {proposals[tab.id].length > 0 && (
              <span
                className={cn(
                  'mr-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold',
                  activeTab === tab.id
                    ? 'bg-[#00b2a9] text-white'
                    : 'bg-slate-100 text-slate-400',
                )}
              >
                {proposals[tab.id].length}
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
          {current.map((proposal) => (
            <ProposalCard
              key={proposal.id}
              proposal={proposal}
              tab={activeTab}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ tab }: { tab: TabId }) {
  const msg: Record<TabId, string> = {
    inProgress: t.emptyStates.inProgress,
    pending: t.emptyStates.pending,
    closed: t.emptyStates.closed,
  };
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
      <InboxIcon size={40} strokeWidth={1.2} />
      <p className="text-sm">{msg[tab]}</p>
    </div>
  );
}

function ProposalCard({
  proposal,
  tab,
}: {
  proposal: ProposalWithOrder;
  tab: TabId;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const order = proposal.order;
  const customer = order.customer;
  const hasDelivery = !!order.delivery;

  const location = [customer?.city, customer?.country]
    .filter(Boolean)
    .join('، ');

  const skills = order.requiredSkills
    ?.map((s) => s.subSkill?.name ?? s.skill?.name)
    .filter(Boolean)
    .join(' ، ');

  const customerName = customer
    ? `${customer.firstName} ${customer.lastName}`
    : '—';

  return (
    <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="text-[#00b2a9] font-semibold text-sm">
            {tab === 'inProgress' ? t.customerData : t.workerData}
          </span>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-slate-400" />
                {t.executionDuration}
                <strong className="text-slate-700">{proposal.duration}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <DollarSign size={14} className="text-slate-400" />
                {proposal.price ? `${proposal.price} ${t.currency}` : '—'}
              </span>
            </div>

            {/* زراير الـ inProgress */}
            {tab === 'inProgress' && (
              <div className="flex items-center gap-2 shrink-0">
                {/* عرض الأوردر دايماً */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    router.push(`/worker-dashboard/orders/${order.id}`)
                  }
                  className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl px-4 gap-1.5"
                >
                  <Eye size={13} />
                  {t.view}
                </Button>

                {/* زرار التسليم لو لسه مسلمش */}
                {!hasDelivery && (
                  <Button
                    size="sm"
                    onClick={() =>
                      router.push(`/worker-dashboard/orders/${order.id}`)
                    }
                    className="bg-[#00b2a9] hover:bg-[#009e96] text-white rounded-xl px-5 gap-1.5"
                  >
                    <PackageCheck size={14} />
                    {t.deliverOrder}
                  </Button>
                )}

                {/* badge لو سلّم */}
                {hasDelivery && (
                  <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-xl">
                    <PackageCheck size={13} />
                    {t.delivered}
                  </span>
                )}
              </div>
            )}

            {/* إلغاء العرض في pending */}
            {tab === 'pending' && (
              <Button
                size="sm"
                variant="outline"
                disabled={isPending}
                onClick={() =>
                  startTransition(async () => {
                    await cancelProposalAction(proposal.id);
                    router.refresh();
                  })
                }
                className="border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-500 hover:border-red-200 rounded-xl px-5 gap-1.5 shrink-0 transition-colors"
              >
                {isPending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <XCircle size={14} />
                )}
                {t.cancelOffer}
              </Button>
            )}

            {tab === 'closed' && (
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-lg">
                {t.completed}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
          <Avatar className="w-9 h-9 shrink-0">
            <AvatarImage src={customer?.user?.image ?? ''} />
            <AvatarFallback className="bg-[#e6f7f6] text-[#26aba4] text-xs font-bold">
              {customer?.firstName?.[0]}
              {customer?.lastName?.[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-700">
              {customerName}
            </p>
          </div>
          <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
        </div>

        <div className="space-y-1.5">
          <p className="font-semibold text-slate-800 text-sm">{order.title}</p>
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
            {order.description}
          </p>
        </div>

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
              {timeAgo(proposal.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
