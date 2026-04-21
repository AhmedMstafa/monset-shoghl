'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import {
  acceptProposalAction,
  rejectProposalAction,
} from '@/lib/actions/proposal';
import dictionary from '@/dictionaries/ar.json';

type Props = {
  proposalId: number;
  orderId: number;
  customerId: number;
};

export default function ProposalActions({
  proposalId,
  orderId,
  customerId,
}: Props) {
  const t = dictionary.proposalActions;
  const [isPending, startTransition] = React.useTransition();
  const [action, setAction] = React.useState<'accept' | 'reject' | null>(null);

  const onAccept = () => {
    setAction('accept');
    startTransition(async () => {
      try {
        const result = await acceptProposalAction(
          proposalId,
          orderId,
          customerId,
        );
        if (result.success) {
          toast.success(t.messages.acceptSuccess);
        } else {
          toast.error(result.message || t.messages.acceptError);
        }
      } catch {
        toast.error(t.messages.serverError);
      } finally {
        setAction(null);
      }
    });
  };

  const onReject = () => {
    setAction('reject');
    startTransition(async () => {
      try {
        const result = await rejectProposalAction(
          proposalId,
          orderId,
          customerId,
        );
        if (result.success) {
          toast.success(t.messages.rejectSuccess);
        } else {
          toast.error(result.message || t.messages.rejectError);
        }
      } catch {
        toast.error(t.messages.serverError);
      } finally {
        setAction(null);
      }
    });
  };

  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={onReject}
        disabled={isPending}
        className="flex-1 flex items-center justify-center gap-2 bg-[#F2F5F7] text-[#A0AEC0] py-2.5 rounded-md text-[12px] font-bold hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending && action === 'reject' ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <XCircle size={14} />
        )}
        {isPending && action === 'reject' ? t.rejecting : t.reject}
      </button>

      <button
        onClick={onAccept}
        disabled={isPending}
        className="flex-1 flex items-center justify-center gap-2 bg-[#1ebba3] text-white py-2.5 rounded-md text-[12px] font-bold shadow-sm hover:bg-[#189e8a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending && action === 'accept' ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <CheckCircle size={14} />
        )}
        {isPending && action === 'accept' ? t.accepting : t.accept}
      </button>
    </div>
  );
}
