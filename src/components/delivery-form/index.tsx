'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { createDeliverySchema } from '@/lib/validations/delivery.validator';
import type { CreateDeliveryInput, DeliveryFormProps } from '@/types/delivery';
import { createDeliveryAction } from '@/lib/actions/delivery.action';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { InputGroup, InputGroupTextarea } from '@/components/ui/input-group';
import FileUploadGroup from '@/app/(auth)/register/_components/form/file-upload-group';
import { useRouter } from 'next/navigation';

export function DeliveryForm({ orderId }: DeliveryFormProps) {
  const router = useRouter();

  const form = useForm<CreateDeliveryInput>({
    resolver: zodResolver(createDeliverySchema),
    defaultValues: {
      details: '',
      attachments: [],
    },
  });

  async function onSubmit(data: CreateDeliveryInput) {
    try {
      const result = await createDeliveryAction(orderId, data);
      if (result.success) {
        toast.success('تم تسليم الأوردر بنجاح، في انتظار تأكيد الدفع');
        router.refresh();
      } else {
        toast.error(result.message || 'حدث خطأ');
      }
    } catch {
      toast.error('خطأ في الخادم');
    }
  }

  return (
    <div className="w-full bg-card shadow-sm rounded-b-xl overflow-hidden">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 md:space-y-10 text-right font-sans"
      >
        <FieldGroup className="gap-5 sm:gap-6 md:gap-8">
          <Controller
            name="details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  التفاصيل <span className="text-destructive">*</span>
                </FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    placeholder="صف مشروعك هنا"
                    rows={5}
                    className="min-h-28 sm:min-h-32 bg-secondary border-none rounded-lg p-3 sm:p-4 text-sm sm:text-base focus-visible:ring-primary/30"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="attachments"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FileUploadGroup
                  label="الملفات"
                  onUrlsChange={(urls) => {
                    const formatted = urls.map((url) => ({
                      url,
                      type: 'FILE',
                    }));
                    field.onChange(formatted);
                  }}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <div className="flex justify-end pt-4 sm:pt-6 border-t border-border/50">
          <Button
            type="submit"
            className="bg-[#0b3154] hover:bg-[#0b3154]/90 text-white px-10 sm:px-16 py-5 sm:py-7 text-base sm:text-lg rounded-md shadow-lg w-full sm:w-auto transition-all active:scale-95"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? 'جاري الإرسال...' : 'إرسال'}
          </Button>
        </div>
      </form>
    </div>
  );
}
