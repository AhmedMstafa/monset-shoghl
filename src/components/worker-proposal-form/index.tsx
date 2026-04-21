'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import {
  Send,
  Clock,
  Globe,
  CheckCircle2,
  XCircle,
  Loader2,
  Trash2,
} from 'lucide-react';
import {
  createProposalAction,
  cancelProposalAction,
} from '@/lib/actions/proposal';
import dictionary from '@/dictionaries/ar.json';

const getProposalSchema = (t: any) =>
  z.object({
    price: z
      .number({ message: t.validation.invalidPrice })
      .min(1, t.validation.priceMin),
    duration: z.string().min(1, t.validation.durationRequired),
    description: z.string().min(10, t.validation.descMin),
  });

type ProposalFormData = z.infer<ReturnType<typeof getProposalSchema>>;

type ExistingProposal = {
  id: number;
  price: number;
  duration: string;
  description: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED';
};

type Props = {
  orderId: number;
  workerId: number;
  orderStatus: string;
  existingProposal: ExistingProposal | null;
};

export default function WorkerProposalForm({
  orderId,
  workerId,
  orderStatus,
  existingProposal,
}: Props) {
  const t = dictionary.workerProposal;
  const [isPending, startTransition] = React.useTransition();
  const [submitted, setSubmitted] = React.useState(false);

  const form = useForm<ProposalFormData>({
    resolver: zodResolver(getProposalSchema(t)),
    defaultValues: {
      price: existingProposal?.price ?? undefined,
      duration: existingProposal?.duration ?? '',
      description: existingProposal?.description ?? '',
    },
  });

  const onSubmit = (data: ProposalFormData) => {
    startTransition(async () => {
      try {
        const result = await createProposalAction(orderId, workerId, data);
        if (result.success) {
          toast.success(t.messages.sendSuccess);
          setSubmitted(true);
        } else {
          toast.error(result.message || t.messages.sendError);
        }
      } catch {
        toast.error(t.messages.serverError);
      }
    });
  };

  const onCancel = () => {
    if (!existingProposal) return;
    if (!confirm(t.messages.cancelConfirm)) return;
    startTransition(async () => {
      try {
        const result = await cancelProposalAction(
          existingProposal.id,
          workerId,
        );
        if (result.success) {
          toast.success(t.messages.cancelSuccess);
        } else {
          toast.error(result.message || t.messages.error);
        }
      } catch {
        toast.error(t.messages.serverError);
      }
    });
  };

  if (orderStatus !== 'OPEN') {
    return (
      <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm p-6 text-center text-[#A0AEC0] text-[13px]">
        {t.messages.notOpen}
      </div>
    );
  }

  if (existingProposal?.status === 'ACCEPTED') {
    return (
      <div className="bg-green-50 border border-green-100 rounded-md p-6 text-right">
        <div className="flex items-center gap-2 justify-end mb-4">
          <h3 className="text-[14px] font-bold text-green-700">
            {t.states.acceptedTitle}
          </h3>
          <CheckCircle2 size={18} className="text-green-600" />
        </div>
        <div className="flex border border-green-100 rounded-md overflow-hidden mb-4">
          <div className="flex-1 p-3 bg-white border-l border-green-100 text-center">
            <p className="text-[10px] text-[#A0AEC0] mb-1">
              {t.form.durationLabel}
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[13px] font-bold text-[#4A5568]">
                {existingProposal.duration} {t.form.days}
              </span>
              <Clock size={14} className="text-[#1ebba3]" />
            </div>
          </div>
          <div className="flex-1 p-3 bg-white text-center">
            <p className="text-[10px] text-[#A0AEC0] mb-1">
              {t.form.priceLabel}
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[13px] font-bold text-[#1ebba3]">
                {existingProposal.price} {t.form.currency}
              </span>
              <Globe size={14} className="text-[#1ebba3]" />
            </div>
          </div>
        </div>
        <p className="text-[12px] text-[#718096] leading-relaxed">
          {existingProposal.description}
        </p>
      </div>
    );
  }

  if (
    existingProposal?.status === 'REJECTED' ||
    existingProposal?.status === 'CANCELLED'
  ) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-md p-6 text-right">
        <div className="flex items-center gap-2 justify-end mb-2">
          <h3 className="text-[14px] font-bold text-red-600">
            {existingProposal.status === 'REJECTED'
              ? t.states.rejectedTitle
              : t.states.cancelledTitle}
          </h3>
          <XCircle size={18} className="text-red-500" />
        </div>
        <p className="text-[12px] text-[#A0AEC0]">{t.states.tryOtherOrders}</p>
      </div>
    );
  }

  if (existingProposal?.status === 'PENDING' && !submitted) {
    return (
      <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm p-6 text-right">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={onCancel}
            disabled={isPending}
            className="flex items-center gap-1 text-[11px] text-red-400 hover:text-red-600 transition-colors disabled:opacity-50"
          >
            <Trash2 size={13} />
            {isPending ? t.form.cancelling : t.form.cancelBtn}
          </button>
          <h3 className="text-[14px] font-bold text-[#2D3748]">
            {t.states.currentOfferTitle}
          </h3>
        </div>
        <div className="flex border border-[#EDF2F7] rounded-md overflow-hidden mb-5">
          <div className="flex-1 p-3 bg-[#FBFDFD] border-l border-[#EDF2F7] text-center">
            <p className="text-[10px] text-[#A0AEC0] mb-1">
              {t.form.durationLabel}
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[13px] font-bold text-[#4A5568]">
                {existingProposal.duration} {t.form.days}
              </span>
              <Clock size={14} className="text-[#1ebba3]" />
            </div>
          </div>
          <div className="flex-1 p-3 bg-[#FBFDFD] text-center">
            <p className="text-[10px] text-[#A0AEC0] mb-1">
              {t.form.priceLabel}
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[13px] font-bold text-[#1ebba3]">
                {existingProposal.price} {t.form.currency}
              </span>
              <Globe size={14} className="text-[#1ebba3]" />
            </div>
          </div>
        </div>
        <p className="text-[12px] text-[#718096] leading-relaxed border border-[#EDF2F7] rounded-md p-3 bg-[#FBFDFD]">
          {existingProposal.description}
        </p>
        <p className="text-center text-[11px] text-[#A0AEC0] mt-4">
          {t.states.waiting}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm p-6 text-right">
      <h3 className="text-[14px] font-bold text-[#2D3748] mb-5">
        {t.states.newOfferTitle}
      </h3>
      <div className="flex gap-4 mb-4">
        <div className="flex-1 space-y-1">
          <label className="text-[10px] text-[#A0AEC0] flex items-center justify-end gap-1">
            {t.form.priceLabel} <Globe size={10} className="text-[#1ebba3]" />
          </label>
          <div className="relative">
            <input
              type="number"
              placeholder={t.form.pricePlaceholder}
              {...form.register('price', { valueAsNumber: true })}
              className="w-full h-10 bg-[#F7FAFC] border border-[#EDF2F7] rounded-md px-3 pl-10 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-[#A0AEC0]">
              {t.form.currency}
            </span>
          </div>
          {form.formState.errors.price && (
            <p className="text-[10px] text-red-500">
              {form.formState.errors.price.message}
            </p>
          )}
        </div>
        <div className="flex-1 space-y-1">
          <label className="text-[10px] text-[#A0AEC0] flex items-center justify-end gap-1">
            {t.form.durationLabel}{' '}
            <Clock size={10} className="text-[#1ebba3]" />
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder={t.form.durationPlaceholder}
              {...form.register('duration')}
              className="w-full h-10 bg-[#F7FAFC] border border-[#EDF2F7] rounded-md px-3 pl-10 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-[#A0AEC0]">
              {t.form.day}
            </span>
          </div>
          {form.formState.errors.duration && (
            <p className="text-[10px] text-red-500">
              {form.formState.errors.duration.message}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-1 mb-5">
        <label className="text-[10px] text-[#A0AEC0] block text-right">
          {t.form.descLabel}
        </label>
        <textarea
          rows={4}
          {...form.register('description')}
          className="w-full bg-[#F7FAFC] border border-[#EDF2F7] rounded-md px-3 py-2 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all resize-none min-h-[100px] placeholder-[#CBD5E0]"
        />
        {form.formState.errors.description && (
          <p className="text-[10px] text-red-500">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={form.handleSubmit(onSubmit)}
        disabled={isPending}
        className="bg-[#1ebba3] text-white px-8 py-2.5 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-[#189e8a] transition-all disabled:opacity-50"
      >
        {isPending ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Send size={15} />
        )}
        {isPending ? t.form.sending : t.form.sendBtn}
      </button>
    </div>
  );
}
