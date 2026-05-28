'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { ad } from '@/dictionaries/ar.json';
import { useRouter } from 'next/navigation';

import { createAdWithAttachmentsSchema } from '@/lib/validations/ad.validator';
import type {
  Category,
  CreateAdWithAttachmentsInput,
  AdAttachment,
  AddAdFormProps,
} from '@/types/ad';
import { createAdAction } from '@/lib/actions/ad';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupTextarea } from '@/components/ui/input-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import FileUploadGroup from '@/app/(auth)/register/_components/form/file-upload-group';
import { Routs } from '@/constants/enums';

export function AddAdForm({ categories = [] }: AddAdFormProps) {
  const router = useRouter();
  const form = useForm<CreateAdWithAttachmentsInput>({
    resolver: zodResolver(createAdWithAttachmentsSchema),
    defaultValues: {
      title: '',
      description: '',
      price: undefined,
      categoryId: undefined,
      attachments: [],
    },
  });

  async function onSubmit(data: CreateAdWithAttachmentsInput) {
    try {
      const result = await createAdAction(data);
      if (result.success) {
        toast.success(ad.publishSuccess);
        form.reset();
        router.push(Routs.ROOT);
      } else {
        toast.error(result.message || ad.dbError);
      }
    } catch {
      toast.error(ad.serverError);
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
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  {ad.titleLabel}
                </FieldLabel>
                <Input
                  {...field}
                  placeholder={ad.titlePlaceholder}
                  className="bg-secondary border-none h-11 sm:h-12 rounded-lg text-sm sm:text-base focus-visible:ring-primary/30"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  {ad.descriptionLabel}
                </FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    placeholder={ad.descriptionPlaceholder}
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
            name="price"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  {ad.priceLabel}
                </FieldLabel>
                <div className="flex justify-start">
                  <div className="bg-secondary rounded-lg border-none w-full max-w-[280px] flex items-center justify-center h-12 px-4 shadow-sm">
                    <Input
                      type="number"
                      className="border-none bg-transparent text-center font-bold text-lg w-24 focus-visible:ring-0 placeholder:text-muted-foreground/40"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value
                            ? parseFloat(e.target.value)
                            : undefined,
                        )
                      }
                      placeholder="000"
                    />
                    <span className="text-foreground/70 font-bold text-sm sm:text-base pr-2 border-r border-border/50 h-6 flex items-center mr-2">
                      {ad.currency}
                    </span>
                  </div>
                </div>
                {fieldState.invalid && (
                  <FieldError
                    errors={[fieldState.error]}
                    className="text-center mt-2"
                  />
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
                  label={ad.imagesLabel}
                  onUrlsChange={(urls) => {
                    const formatted = urls.map((url) => ({
                      url,
                      type: 'IMAGE',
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

          <Controller
            name="categoryId"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  {ad.categoryLabel}
                </FieldLabel>
                <Select
                  onValueChange={(val) => field.onChange(parseInt(val))}
                  value={field.value ? field.value.toString() : ''}
                >
                  <SelectTrigger className="w-full sm:w-72 bg-secondary border-none h-11 sm:h-12 rounded-lg text-sm sm:text-base">
                    <SelectValue placeholder={ad.categoryPlaceholder} />
                  </SelectTrigger>
                  <SelectContent
                    dir="rtl"
                    className="w-(--radix-select-trigger-width) bg-card border-border"
                    position="popper"
                    sideOffset={4}
                  >
                    {Array.isArray(categories) &&
                      categories.map((cat) => (
                        <SelectItem
                          key={cat.id}
                          value={cat.id.toString()}
                          className="text-sm sm:text-base hover:bg-primary focus:bg-primary cursor-pointer"
                        >
                          {cat.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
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
            {form.formState.isSubmitting ? ad.publishing : ad.publish}
          </Button>
        </div>
      </form>
    </div>
  );
}
