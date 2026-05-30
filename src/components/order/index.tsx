'use client';

import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { order } from '@/dictionaries/ar.json';
import { useRouter } from 'next/navigation';
import type { AddOrderFormProps } from '@/types/order';
import { createOrderAction } from '@/lib/actions/order';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupTextarea } from '@/components/ui/input-group';
import FileUploadGroup from '@/app/(auth)/register/_components/form/file-upload-group';
import Link from '../link';
import { Routs } from '@/constants/enums';

type OrderFormValues = {
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  budget?: number | undefined;
  expectedDuration?: string;
  skillIds?: number[];
  subSkillIds?: number[];
  attachments?: { url: string; type: 'IMAGE' | 'VIDEO' | 'FILE' }[];
};

export function AddOrderForm({ availableSkills }: AddOrderFormProps) {
  const router = useRouter();
  const [selectedMainSkill, setSelectedMainSkill] = React.useState<
    number | null
  >(null);

  const form = useForm<OrderFormValues>({
    defaultValues: {
      title: '',
      description: '',
      status: 'OPEN',
      skillIds: [],
      subSkillIds: [],
      attachments: [],
    },
  });

  const selectedSubSkillIds = form.watch('subSkillIds') ?? [];

  const onSubmit = async (data: OrderFormValues) => {
    // validation يدوي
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

    try {
      const result = await createOrderAction({
        title: data.title,
        description: data.description,
        status: data.status,
        budget: data.budget,
        expectedDuration: data.expectedDuration,
        skillIds: data.skillIds,
        subSkillIds: data.subSkillIds,
        attachments: data.attachments,
      });

      if (result.success) {
        toast.success(order.success);
        form.reset();
        router.push(Routs.ROOT);
        setSelectedMainSkill(null);
      } else {
        toast.error(result.message || order.dbError);
      }
    } catch {
      toast.error(order.serverError);
    }
  };

  const toggleSubSkill = (subId: number) => {
    const currentSub = [...selectedSubSkillIds];
    const index = currentSub.indexOf(subId);
    if (index > -1) {
      currentSub.splice(index, 1);
    } else {
      currentSub.push(subId);
    }
    form.setValue('subSkillIds', currentSub, { shouldValidate: true });
    if (selectedMainSkill) {
      form.setValue('skillIds', [selectedMainSkill], { shouldValidate: true });
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-10 text-right"
    >
      <FieldGroup className="space-y-8">
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={!!fieldState.error}>
              <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                {order.titleLabel}
              </FieldLabel>
              <Input
                {...field}
                placeholder={order.titlePlaceholder}
                className="h-12 bg-gray-50 border-gray-200 rounded-lg focus:ring-[#26b1a5]"
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={!!fieldState.error}>
              <FieldLabel className="text-sm font-bold text-gray-700 mb-2 block">
                {order.descriptionLabel}
              </FieldLabel>
              <InputGroup>
                <InputGroupTextarea
                  {...field}
                  placeholder={order.descriptionPlaceholder}
                  rows={6}
                  className="bg-gray-50 border-gray-200 rounded-lg min-h-[150px] p-4 text-sm leading-loose"
                />
              </InputGroup>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="attachments"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FileUploadGroup
                label={order.attachmentsLabel}
                onUrlsChange={(urls) => {
                  const formatted = urls.map((url) => ({
                    url,
                    type: 'IMAGE' as const,
                  }));
                  field.onChange(formatted);
                }}
              />
            </Field>
          )}
        />

        <Field>
          <FieldLabel className="text-sm font-bold text-gray-700 mb-4 block">
            {order.skillsLabel}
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
              <p className="text-xs text-gray-500 mb-4">
                {order.subSkillsHint}
              </p>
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

      <div className="flex flex-row-reverse items-center justify-start gap-4 pt-6 border-t border-gray-100">
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="bg-[#26b1a5] hover:bg-[#1e8f85] text-white px-10 py-6 rounded-lg text-base cursor-pointer"
        >
          {form.formState.isSubmitting ? order.sending : order.send}
        </Button>

        <Link
          href={Routs.ROOT}
          className="text-[#26b1a5] hover:bg-[#26b1a5]/10 px-10 py-4 text-base rounded-lg transition-colors"
        >
          {order.back}
        </Link>
      </div>
    </form>
  );
}
