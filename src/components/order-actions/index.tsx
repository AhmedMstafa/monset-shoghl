'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Edit3,
  PauseCircle,
  PlayCircle,
  Trash2,
  Save,
  X,
  Type,
  AlignRight,
  DollarSign,
} from 'lucide-react';

import type { OrderActionsProps } from '@/types/order';
import {
  deleteOrderAction,
  toggleOrderAction,
  updateOrderAction,
} from '@/lib/actions/order';
import dictionary from '@/dictionaries/ar.json';

type UpdateFormValues = {
  title: string;
  description: string;
  budget: number | undefined;
};

export default function OrderActions({
  orderId,
  customerId,
  status,
  initialData,
}: OrderActionsProps) {
  const t = dictionary.orderActions;
  const [isPending, startTransition] = React.useTransition();
  const [isEditing, setIsEditing] = React.useState(false);

  const form = useForm<UpdateFormValues>({
    defaultValues: {
      title: initialData.title,
      description: initialData.description,
      budget: initialData.budget ?? undefined,
    },
  });

  const onSave = (data: UpdateFormValues) => {
    if (!data.title || data.title.length < 5) {
      form.setError('title', {
        message: 'العنوان يجب أن يكون 5 حروف على الأقل',
      });
      return;
    }
    if (!data.description || data.description.length < 20) {
      form.setError('description', {
        message: 'الوصف يجب أن يكون 20 حرف على الأقل',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateOrderAction(orderId, customerId, {
          title: data.title,
          description: data.description,
          budget: data.budget,
        });
        if (result.success) {
          toast.success(t.messages.updateSuccess);
          setIsEditing(false);
        } else {
          toast.error(result.message || t.messages.updateError);
        }
      } catch {
        toast.error(t.messages.serverError);
      }
    });
  };

  const onToggle = () => {
    startTransition(async () => {
      try {
        await toggleOrderAction(orderId, customerId, status);
        toast.success(
          status === 'PAUSED'
            ? t.messages.activateSuccess
            : t.messages.pauseSuccess,
        );
      } catch {
        toast.error(t.messages.statusError);
      }
    });
  };

  const onDelete = () => {
    if (confirm(t.confirmDelete)) {
      startTransition(async () => {
        try {
          await deleteOrderAction(orderId, customerId);
          toast.success(t.messages.deleteSuccess);
        } catch {
          toast.error(t.messages.deleteError);
        }
      });
    }
  };

  return (
    <div className="space-y-3">
      <button
        onClick={() => setIsEditing((prev) => !prev)}
        className="w-full bg-[#1ebba3] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 text-[13px] shadow-sm hover:bg-[#189e8a] transition-all"
      >
        <Edit3 size={16} />
        {isEditing ? t.cancelEdit : t.editOrder}
      </button>

      {isEditing && (
        <div className="bg-white rounded-md shadow-sm border border-[#1ebba3]/40 p-5 space-y-4 text-right animate-in fade-in slide-in-from-top-2 duration-200">
          <h3 className="text-[13px] font-bold text-[#4A5568] border-b border-gray-100 pb-2">
            {t.editOrder}
          </h3>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 flex items-center justify-end gap-1">
              {t.titleLabel} <Type size={10} />
            </label>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <input
                    {...field}
                    className={`w-full h-10 bg-gray-50 border rounded-md px-3 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all ${
                      fieldState.invalid ? 'border-red-300' : 'border-gray-100'
                    }`}
                    placeholder={t.titlePlaceholder}
                  />
                  {fieldState.error && (
                    <p className="text-[10px] text-red-500 mt-1 text-right">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 flex items-center justify-end gap-1">
              {t.budgetLabel} <DollarSign size={10} />
            </label>
            <Controller
              name="budget"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <input
                    type="number"
                    value={field.value ?? ''}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value ? Number(e.target.value) : undefined,
                      )
                    }
                    className={`w-full h-10 bg-gray-50 border rounded-md px-3 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all ${
                      fieldState.invalid ? 'border-red-300' : 'border-gray-100'
                    }`}
                    placeholder={t.budgetPlaceholder}
                  />
                  {fieldState.error && (
                    <p className="text-[10px] text-red-500 mt-1 text-right">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 flex items-center justify-end gap-1">
              {t.descLabel} <AlignRight size={10} />
            </label>
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <textarea
                    {...field}
                    rows={4}
                    className={`w-full bg-gray-50 border rounded-md px-3 py-2 text-[12px] text-right focus:outline-none focus:ring-1 focus:ring-[#1ebba3] transition-all resize-none min-h-[100px] ${
                      fieldState.invalid ? 'border-red-300' : 'border-gray-100'
                    }`}
                    placeholder={t.descPlaceholder}
                  />
                  {fieldState.error && (
                    <p className="text-[10px] text-red-500 mt-1 text-right">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={form.handleSubmit(onSave)}
              disabled={isPending}
              className="bg-[#1ebba3] text-white py-2 rounded-md font-bold text-[11px] flex items-center justify-center gap-2 hover:bg-[#189e8a] disabled:opacity-50 transition-all"
            >
              <Save size={14} />
              {isPending ? t.saving : t.save}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                form.reset();
              }}
              className="bg-[#F2F5F7] text-[#A0AEC0] py-2 rounded-md font-bold text-[11px] flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
            >
              <X size={14} /> {t.cancel}
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onToggle}
          disabled={isPending}
          className="bg-white text-[#1ebba3] border border-[#1ebba3] py-2.5 rounded-lg font-bold text-[12px] flex items-center justify-center gap-2 hover:bg-teal-50 disabled:opacity-50 transition-all"
        >
          {status === 'PAUSED' ? (
            <>
              <PlayCircle size={16} /> {t.activate}
            </>
          ) : (
            <>
              <PauseCircle size={16} /> {t.pause}
            </>
          )}
        </button>

        <button
          onClick={onDelete}
          disabled={isPending}
          className="bg-[#F2F5F7] text-[#A0AEC0] py-2.5 rounded-lg font-bold text-[12px] flex items-center justify-center gap-2 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50"
        >
          <Trash2 size={16} />
          {isPending ? t.deleting : t.delete}
        </button>
      </div>
    </div>
  );
}
