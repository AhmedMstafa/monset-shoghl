'use client';

import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useTransition, useState } from 'react';
import { Loader2, Trash2, AlertTriangle, X } from 'lucide-react';

import { updateOrderAction, deleteOrderAction } from '@/lib/actions/order';
import dictionary from '@/dictionaries/ar.json';
import type { EditOrderFormProps } from '@/types/order';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupTextarea } from '@/components/ui/input-group';

// ─── Local form type منفصل عن الـ zod ────────────────────────────────────────
type EditOrderFormValues = {
  title: string;
  description: string;
  budget: number | undefined;
  expectedDuration: string | undefined;
  skillIds: number[];
  subSkillIds: number[];
};

export default function EditOrderForm({
  order,
  availableSkills,
}: EditOrderFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [showConfirm, setShowConfirm] = useState(false);

  const currentSkillId = order.requiredSkills?.[0]?.skill?.id ?? null;
  const currentSubSkillIds =
    order.requiredSkills
      ?.map((s) => s.subSkill?.id)
      .filter((id): id is number => !!id) ?? [];

  const [selectedMainSkill, setSelectedMainSkill] = React.useState<
    number | null
  >(currentSkillId);

  const t = dictionary.editOrderForm;

  const form = useForm<EditOrderFormValues>({
    defaultValues: {
      title: order.title,
      description: order.description,
      budget: order.budget ?? undefined,
      expectedDuration: order.expectedDuration ?? undefined,
      skillIds: currentSkillId ? [currentSkillId] : [],
      subSkillIds: currentSubSkillIds,
    },
  });

  const selectedSubSkillIds = form.watch('subSkillIds') ?? [];

  // ── Submit ────────────────────────────────────────────────────────────────────
  const onSubmit = (data: EditOrderFormValues) => {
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
      const result = await updateOrderAction(order.id, order.customerId, {
        title: data.title,
        description: data.description,
        budget: data.budget,
        expectedDuration: data.expectedDuration,
        skillIds: data.skillIds,
        subSkillIds: data.subSkillIds,
      });

      if (result.success) {
        toast.success(t.updateSuccess);
        router.push('/customer-dashboard/profile/orders');
        router.refresh();
      } else {
        toast.error(result.message ?? t.updateError);
      }
    });
  };

  // ── Delete ────────────────────────────────────────────────────────────────────
  const handleDelete = () => {
    startDeleteTransition(async () => {
      try {
        await deleteOrderAction(order.id, order.customerId);
        toast.success(t.deleteSuccess);
        router.push('/customer-dashboard/profile/orders');
        router.refresh();
      } catch {
        toast.error(t.deleteError);
      } finally {
        setShowConfirm(false);
      }
    });
  };

  // ── Toggle subskill ───────────────────────────────────────────────────────────
  const toggleSubSkill = (subId: number) => {
    const current = [...selectedSubSkillIds];
    const index = current.indexOf(subId);
    if (index > -1) current.splice(index, 1);
    else current.push(subId);
    form.setValue('subSkillIds', current, { shouldValidate: true });
    if (selectedMainSkill) {
      form.setValue('skillIds', [selectedMainSkill], { shouldValidate: true });
    }
  };

  return (
    <>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-10 text-right"
      >
        <FieldGroup className="space-y-8">
          {/* Title */}
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={!!fieldState.error}>
                <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                  {t.titleLabel}
                </FieldLabel>
                <Input
                  {...field}
                  placeholder={t.titlePlaceholder}
                  className="h-12 bg-gray-50 border-gray-200 rounded-lg"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* Description */}
          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={!!fieldState.error}>
                <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                  {t.descriptionLabel}
                </FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    placeholder={t.descriptionPlaceholder}
                    rows={6}
                    className="bg-gray-50 border-gray-200 rounded-lg min-h-[150px] p-4 text-sm leading-loose"
                  />
                </InputGroup>
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* Budget */}
          <Controller
            name="budget"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={!!fieldState.error}>
                <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                  {t.budgetLabel}
                </FieldLabel>
                <Input
                  type="number"
                  value={field.value ?? ''}
                  onChange={(e) =>
                    field.onChange(
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                  placeholder={t.budgetPlaceholder}
                  className="h-12 bg-gray-50 border-gray-200 rounded-lg"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* Expected Duration */}
          <Controller
            name="expectedDuration"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={!!fieldState.error}>
                <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                  {t.expectedDurationLabel}
                </FieldLabel>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t.expectedDurationPlaceholder}
                  className="h-12 bg-gray-50 border-gray-200 rounded-lg"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* Skills */}
          <Field>
            <FieldLabel className="text-sm font-bold text-gray-700 mb-4 block">
              {t.skillsLabel}
            </FieldLabel>
            <div className="flex flex-wrap gap-2 mb-6">
              {availableSkills.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => {
                    setSelectedMainSkill(skill.id);
                    form.setValue('skillIds', [skill.id]);
                    form.setValue('subSkillIds', []);
                  }}
                  className={`px-4 py-2 rounded-md border text-xs transition-all ${
                    selectedMainSkill === skill.id
                      ? 'bg-[#26b1a5] text-white border-[#26b1a5]'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {skill.name}
                </button>
              ))}
            </div>

            {selectedMainSkill && (
              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300">
                <p className="text-xs text-gray-500 mb-4">{t.skillsHint}</p>
                <div className="flex flex-wrap gap-2">
                  {availableSkills
                    .find((s) => s.id === selectedMainSkill)
                    ?.subSkills.map((sub) => (
                      <label
                        key={sub.id}
                        className={`px-4 py-1.5 rounded-full border cursor-pointer text-xs transition-all ${
                          sub.id !== undefined &&
                          selectedSubSkillIds.includes(sub.id)
                            ? 'bg-[#26b1a5] border-[#26b1a5] text-white'
                            : 'bg-white border-gray-200 text-gray-500 hover:border-[#26b1a5]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="hidden"
                          checked={
                            sub.id !== undefined &&
                            selectedSubSkillIds.includes(sub.id)
                          }
                          onChange={() =>
                            sub.id !== undefined && toggleSubSkill(sub.id)
                          }
                        />
                        {sub.name}
                      </label>
                    ))}
                </div>
              </div>
            )}
          </Field>
        </FieldGroup>

        {/* Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowConfirm(true)}
            disabled={isDeleting}
            className="border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300 gap-2"
          >
            <Trash2 size={15} />
            {t.deleteOrder}
          </Button>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.back()}
              className="text-slate-500 px-6"
            >
              {t.cancel}
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#26b1a5] hover:bg-[#1e8f85] text-white px-10 py-6 rounded-lg text-base gap-2"
            >
              {isPending && <Loader2 size={15} className="animate-spin" />}
              {isPending ? t.submitting : t.submit}
            </Button>
          </div>
        </div>
      </form>

      {/* Confirm Delete Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowConfirm(false)}
          />
          <div
            className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4 z-10"
            dir="rtl"
          >
            <button
              onClick={() => setShowConfirm(false)}
              className="absolute top-4 left-4 text-slate-400 hover:text-slate-600"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                <AlertTriangle size={18} className="text-red-500" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">
                {t.confirmDeleteTitle}
              </h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              {t.confirmDeleteMessage}
            </p>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowConfirm(false)}
                disabled={isDeleting}
                className="px-6"
              >
                {t.cancel}
              </Button>
              <Button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-500 hover:bg-red-600 text-white gap-2 px-6"
              >
                {isDeleting && <Loader2 size={14} className="animate-spin" />}
                {t.confirmDeleteButton}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
