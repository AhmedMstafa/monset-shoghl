'use client';

import { useState, useTransition } from 'react';
import { useForm, useWatch, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Plus, X, Star } from 'lucide-react';
import {
  User,
  MapPin,
  CreditCard,
  Link as LinkIcon,
  Briefcase,
  FileText,
  Languages,
  Image as ImageIcon,
} from 'lucide-react';

import dictionary from '@/dictionaries/ar.json';
import { updateCustomerProfileAction } from '@/lib/actions/customer';
import { updateWorkerProfileAction } from '@/lib/actions/worker';

const { ad, editProfileForm: t } = dictionary;
import FormInput from '@/app/(auth)/register/_components/form/form-input';
import GenderSelector from '@/app/(auth)/register/_components/form/gender-selector';
import FormBTN from '@/app/(auth)/register/_components/form/form-btn';
import FileUploadGroup from '@/app/(auth)/register/_components/form/file-upload-group';
import LocationFields from '@/app/(auth)/register/_components/form/location-input';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SubSkill {
  id: number;
  name: string;
}
interface SkillItem {
  id: number;
  name: string;
  subSkills: SubSkill[];
}
interface LookupItem {
  id: number;
  name: string;
}
interface ExternalProfileItem {
  platform: string;
  logoUrl?: string | null;
}

interface Lookups {
  categories?: LookupItem[];
  skills?: SkillItem[];
  languages?: LookupItem[];
  specializations?: LookupItem[];
  tags?: LookupItem[];
  workerExternalProfiles?: ExternalProfileItem[];
}

const socialLinksSchema = z.object({
  khamsat: z.string().optional(),
  mostaql: z.string().optional(),
  bahr: z.string().optional(),
  pinterest: z.string().optional(),
  fiverr: z.string().optional(),
  upwork: z.string().optional(),
  instagram: z.string().optional(),
  twitter: z.string().optional(),
  linkedin: z.string().optional(),
  other: z.string().optional(),
});

const customerSchema = z.object({
  firstName: z.string().min(2, t.validation.firstNameRequired),
  lastName: z.string().min(2, t.validation.lastNameRequired),
  gender: z.enum(['MALE', 'FEMALE']),
  nationality: z.string().min(1, t.validation.nationalityRequired),
  country: z.string().min(1, t.validation.countryRequired),
  city: z.string().min(1, t.validation.cityRequired),
  district: z.string().optional(),
  nationalId: z.string().optional(),
});

const workerSchema = z.object({
  fullName: z.string().min(2, t.validation.fullNameRequired),
  firstName: z.string().min(2, t.validation.firstNameRequired),
  lastName: z.string().min(2, t.validation.lastNameRequired),
  gender: z.enum(['MALE', 'FEMALE']),
  nationality: z.string().min(1, t.validation.nationalityRequired),
  country: z.string().min(1, t.validation.countryRequired),
  city: z.string().min(1, t.validation.cityRequired),
  district: z.string().optional(),
  nationalId: z.string().optional(),
  jobTitle: z.string().min(2, t.validation.jobTitleRequired),
  categoryId: z.number().optional(),
  bio: z.string().optional(),
  skills: z
    .array(
      z.object({
        id: z.number().optional(),
        skillId: z.number().optional(),
        subSkillId: z.number().optional(),
        name: z.string(),
        level: z.number().min(1).max(5),
      }),
    )
    .optional(),
  certifications: z
    .array(
      z.object({
        id: z.number().optional(),
        name: z.string(),
        level: z.number().min(1).max(5),
      }),
    )
    .optional(),
  languages: z
    .array(
      z.object({
        id: z.number().optional(),
        languageId: z.number().optional(),
        name: z.string(),
        level: z.number().min(1).max(5),
      }),
    )
    .optional(),
  badges: z
    .array(
      z.object({
        id: z.number().optional(),
        tagId: z.number().optional(),
        name: z.string(),
      }),
    )
    .optional(),
  externalProfiles: z
    .array(
      z.object({
        id: z.number().optional(),
        detailId: z.number().optional(),
        platform: z.string().min(1, t.validation.platformRequired),
        profileUrl: z.string().min(1, t.validation.profileUrlRequired),
      }),
    )
    .optional(),
  portfolioUrls: z.array(z.string()).optional(),
  socialLinks: socialLinksSchema.optional(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;
type WorkerFormValues = z.infer<typeof workerSchema>;

type BaseProfile = {
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  nationality: string;
  country: string;
  city: string;
  district?: string | null;
  nationalId?: string | null;
  socialLinks?: Record<string, string> | null;
  email?: string;
  phone?: string;
};

type CustomerProfile = BaseProfile & { role: 'customer' };

type WorkerProfile = BaseProfile & {
  role: 'worker';
  fullName?: string;
  categoryId?: number;
  jobTitle?: string;
  bio?: string;
  skills?: {
    id?: number;
    skillId?: number;
    subSkillId?: number;
    name: string;
    level: number;
  }[];
  certifications?: {
    id?: number;
    name: string;
    level: number;
  }[];
  languages?: {
    id?: number;
    languageId?: number;
    name: string;
    level: number;
  }[];
  badges?: {
    id?: number;
    tagId?: number;
    name: string;
  }[];
  externalProfiles?: {
    id?: number;
    detailId?: number;
    platform: string;
    profileUrl: string;
  }[];
  portfolioUrls?: string[];
};

type EditProfileFormProps = {
  profile: CustomerProfile | WorkerProfile;
  lookups?: Lookups | null;
};

function SectionCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6 border-none shadow-sm rounded-2xl bg-white" dir="rtl">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-[#e6f7f6] flex items-center justify-center shrink-0">
          <Icon size={14} className="text-[#26aba4]" />
        </div>
        <h2 className="font-bold text-slate-700 text-sm">{title}</h2>
      </div>
      <Separator className="mb-5" />
      {children}
    </Card>
  );
}

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className="transition-colors"
        >
          <Star
            size={18}
            className={
              s <= value
                ? 'text-[#26aba4] fill-[#26aba4]'
                : 'text-slate-200 fill-slate-200'
            }
          />
        </button>
      ))}
    </div>
  );
}

function SkillTag({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-2 border border-[#26aba4] bg-[#f0f9f9] rounded-xl px-4 py-2 text-sm text-[#26aba4]">
      <button
        type="button"
        onClick={onRemove}
        className="hover:text-red-400 transition-colors"
      >
        <X size={13} />
      </button>
      <span className="font-medium">{name}</span>
    </div>
  );
}

function PersonalInfoSection({
  register,
  control,
  errors,
  profile,
  showJobTitle = false,
  showBio = false,
  countryCode,
  setCountryCode,
  setValue,
  watch,
}: {
  register: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  control: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  errors: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  profile: CustomerProfile | WorkerProfile;
  showJobTitle?: boolean;
  showBio?: boolean;
  countryCode: string;
  setCountryCode: (code: string) => void;
  setValue: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  watch: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}) {
  return (
    <>
      <SectionCard icon={User} title={t.personalInfoTitle}>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label={t.firstNameLabel}
              placeholder={t.firstNamePlaceholder}
              required
              {...register('firstName')}
              error={errors.firstName?.message}
            />
            <FormInput
              label={t.lastNameLabel}
              placeholder={t.lastNamePlaceholder}
              required
              {...register('lastName')}
              error={errors.lastName?.message}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label={t.emailLabel}
              placeholder={t.emailLabel}
              required
              value={profile.email ?? ''}
              readOnly
              dir="ltr"
              className="bg-slate-50 cursor-not-allowed text-slate-400"
            />
            <FormInput
              label={t.phoneLabel}
              placeholder="000000"
              required
              value={profile.phone ?? ''}
              readOnly
              dir="ltr"
              className="bg-slate-50 cursor-not-allowed text-slate-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 items-start">
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <GenderSelector
                  value={field.value === 'MALE' ? 'male' : 'female'}
                  onChange={(v) =>
                    field.onChange(v === 'male' ? 'MALE' : 'FEMALE')
                  }
                  label={t.genderLabel}
                />
              )}
            />
            {showJobTitle ? (
              <FormInput
                label={t.jobTitleLabel}
                placeholder={t.jobTitlePlaceholder}
                required
                {...register('jobTitle')}
                error={errors.jobTitle?.message}
              />
            ) : (
              <FormInput
                label={t.nationalityLabel}
                placeholder={t.nationalityLabel}
                required
                {...register('nationality')}
                error={errors.nationality?.message}
              />
            )}
          </div>

          {showJobTitle && (
            <FormInput
              label={t.nationalityLabel}
              placeholder={t.nationalityLabel}
              required
              {...register('nationality')}
              error={errors.nationality?.message}
            />
          )}
        </div>
      </SectionCard>

      <SectionCard icon={CreditCard} title={t.accountTypeTitle}>
        <div className="space-y-5">
          <div className="flex items-center gap-6 h-10 justify-end">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-[#37383B]">
              <input
                type="radio"
                name="entityType"
                value="INDIVIDUAL"
                defaultChecked
                className="w-4 h-4 accent-[#26aba4]"
              />
              {t.individual}
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-[#37383B]">
              <input
                type="radio"
                name="entityType"
                value="COMPANY"
                className="w-4 h-4 accent-[#26aba4]"
              />
              {t.company}
            </label>
          </div>
          <FormInput
            label={t.nationalIdLabel}
            placeholder="0000000000000"
            required
            dir="ltr"
            {...register('nationalId')}
            error={errors.nationalId?.message}
          />
        </div>
      </SectionCard>

      {showBio && (
        <SectionCard icon={FileText} title={t.aboutMeTitle}>
          <FormInput
            label=""
            placeholder={t.bioPlaceholder}
            multiline
            {...register('bio')}
          />
        </SectionCard>
      )}

      <SectionCard icon={MapPin} title={t.locationTitle}>
        <LocationFields
          countryCode={countryCode}
          cityName={watch('city') ?? ''}
          district={watch('district') ?? ''}
          showNationality={false}
          showDistrict={true}
          errors={errors}
          onCountryChange={(code, name) => {
            setCountryCode(code);
            setValue('country', name, { shouldValidate: true });
            setValue('city', '');
          }}
          onCityChange={(name) =>
            setValue('city', name, { shouldValidate: true })
          }
          onDistrictChange={(val) => setValue('district', val)}
        />
      </SectionCard>
    </>
  );
}

function CustomerForm({ profile }: { profile: CustomerProfile }) {
  const [isPending, startTransition] = useTransition();
  const [countryCode, setCountryCode] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      gender: profile.gender,
      nationality: profile.nationality,
      country: profile.country,
      city: profile.city,
      district: profile.district ?? '',
      nationalId: profile.nationalId ?? '',
    },
  });

  const onSubmit = (values: CustomerFormValues) => {
    startTransition(async () => {
      const result = await updateCustomerProfileAction(values);
      if (result.success) {
        toast.success(result.message ?? t.saveSuccess);
      } else {
        toast.error(result.message ?? t.saveError);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <PersonalInfoSection
        register={register}
        control={control}
        errors={errors}
        profile={profile}
        showJobTitle={false}
        showBio={false}
        countryCode={countryCode}
        setCountryCode={setCountryCode}
        setValue={setValue}
        watch={watch}
      />

      <div className="flex justify-end pb-4">
        <FormBTN
          type="submit"
          text={t.saveChanges}
          isLoading={isPending}
          className="h-11 px-8 rounded-xl text-base min-w-0"
        />
      </div>
    </form>
  );
}

function WorkerForm({
  profile,
  lookups,
}: {
  profile: WorkerProfile;
  lookups?: Lookups | null;
}) {
  const [isPending, startTransition] = useTransition();
  const [countryCode, setCountryCode] = useState('');
  const [activeSkillId, setActiveSkillId] = useState<number | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [portfolioUrls, setPortfolioUrls] = useState<string[]>(
    profile.portfolioUrls ?? [],
  );

  const sl = (profile.socialLinks ?? {}) as Record<string, string>;

  const categoryOptions = lookups?.categories ?? [];
  const skillOptions = lookups?.skills ?? [];
  const languageOptions = lookups?.languages ?? [];
  const platformOptions = lookups?.workerExternalProfiles ?? [];

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<WorkerFormValues>({
    resolver: zodResolver(workerSchema),
    defaultValues: {
      fullName: profile.fullName ?? `${profile.firstName} ${profile.lastName}`,
      firstName: profile.firstName,
      lastName: profile.lastName,
      gender: profile.gender,
      nationality: profile.nationality,
      country: profile.country,
      city: profile.city,
      district: profile.district ?? '',
      nationalId: profile.nationalId ?? '',
      categoryId: profile.categoryId ?? undefined,
      jobTitle: profile.jobTitle ?? '',
      bio: profile.bio ?? '',
      skills: profile.skills ?? [{ name: '', level: 1 }],
      certifications: profile.certifications ?? [{ name: '', level: 1 }],
      languages: profile.languages ?? [{ name: '', level: 1 }],
      badges: profile.badges ?? [],
      externalProfiles: profile.externalProfiles ?? [],
      socialLinks: {
        khamsat: sl.khamsat ?? '',
        mostaql: sl.mostaql ?? '',
        bahr: sl.bahr ?? '',
        pinterest: sl.pinterest ?? '',
        fiverr: sl.fiverr ?? '',
        upwork: sl.upwork ?? '',
        instagram: sl.instagram ?? '',
        twitter: sl.twitter ?? '',
        linkedin: sl.linkedin ?? '',
        other: sl.other ?? '',
      },
    },
  });

  // useFieldArray للـ skills / certifications / languages
  const {
    fields: skillFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray({ control, name: 'skills' });
  const {
    fields: certFields,
    append: appendCert,
    remove: removeCert,
  } = useFieldArray({ control, name: 'certifications' });
  const {
    fields: languageFields,
    append: appendLang,
    remove: removeLang,
  } = useFieldArray({ control, name: 'languages' });
  const {
    fields: badgesFields,
    append: appendBadge,
    remove: removeBadge,
  } = useFieldArray({ control, name: 'badges' });
  const {
    fields: externalProfileFields,
    append: appendExternalProfile,
    remove: removeExternalProfile,
  } = useFieldArray({ control, name: 'externalProfiles' });

  const badgesWatch = (useWatch({
    control,
    name: 'badges',
    defaultValue: [],
  }) ?? []) as NonNullable<WorkerFormValues['badges']> | [];
  const selectedBadgeIds = badgesWatch.map((badge) => badge.tagId);
  const skillsWatch = (useWatch({
    control,
    name: 'skills',
    defaultValue: [],
  }) ?? []) as NonNullable<WorkerFormValues['skills']> | [];
  const languagesWatch = (useWatch({
    control,
    name: 'languages',
    defaultValue: [],
  }) ?? []) as NonNullable<WorkerFormValues['languages']> | [];
  const externalProfilesWatch = (useWatch({
    control,
    name: 'externalProfiles',
    defaultValue: [],
  }) ?? []) as NonNullable<WorkerFormValues['externalProfiles']> | [];

  const onSubmit = (values: WorkerFormValues) => {
    startTransition(async () => {
      const result = await updateWorkerProfileAction({
        ...values,
        skills: values.skills?.map((s) => ({
          id: s.id,
          skillId: s.skillId,
          subSkillId: s.subSkillId,
          level: s.level,
        })),
      });
      if (result.success) {
        toast.success(result.message ?? t.saveSuccess);
      } else {
        toast.error(result.message ?? t.saveError);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <PersonalInfoSection
        register={register}
        control={control}
        errors={errors}
        profile={profile}
        showJobTitle={true}
        showBio={true}
        countryCode={countryCode}
        setCountryCode={setCountryCode}
        setValue={setValue}
        watch={watch}
      />

      {categoryOptions.length > 0 && (
        <SectionCard icon={Briefcase} title={t.categoryTitle}>
          <Controller
            name="categoryId"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-foreground font-bold text-sm sm:text-base mb-2 block">
                  {ad.categoryLabel}
                </FieldLabel>
                <Select
                  onValueChange={(val) =>
                    field.onChange(val ? parseInt(val) : undefined)
                  }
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
                    {categoryOptions.map((cat) => (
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
        </SectionCard>
      )}

      <SectionCard icon={Briefcase} title={t.skillsTitle}>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          {t.skillsHint}
        </p>

        {skillFields.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {skillFields.map((field, index) => (
              <SkillTag
                key={field.id}
                name={skillsWatch[index]?.name || '—'}
                onRemove={() => removeSkill(index)}
              />
            ))}
          </div>
        )}

        {skillOptions.length > 0 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() =>
                    setActiveSkillId(
                      activeSkillId === skill.id ? null : skill.id,
                    )
                  }
                  className={`px-4 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                    activeSkillId === skill.id
                      ? 'bg-[#26aba4] border-[#26aba4] text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-[#26aba4] hover:text-[#26aba4]'
                  }`}
                >
                  {skill.name}
                </button>
              ))}
            </div>

            {skillOptions.find((s) => s.id === activeSkillId) &&
              skillOptions.find((s) => s.id === activeSkillId)!.subSkills
                .length > 0 && (
                <div className="bg-slate-50 rounded-xl p-4 border border-dashed border-slate-200">
                  <p className="text-xs text-slate-400 mb-3">
                    {t.skillSubSpecialization}{' '}
                    <strong>
                      {skillOptions.find((s) => s.id === activeSkillId)?.name}
                    </strong>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions
                      .find((s) => s.id === activeSkillId)
                      ?.subSkills.map((sub) => {
                        const alreadyAdded = skillFields.some(
                          (_, i) => skillsWatch[i]?.subSkillId === sub.id,
                        );
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => {
                              if (!alreadyAdded && activeSkillId !== null) {
                                appendSkill({
                                  skillId: activeSkillId || undefined,
                                  subSkillId: sub.id,
                                  name: sub.name,
                                  level: 1,
                                });
                              }
                            }}
                            className={`px-4 py-1.5 rounded-full border text-xs transition-all ${
                              alreadyAdded
                                ? 'bg-[#26aba4] border-[#26aba4] text-white opacity-60 cursor-not-allowed'
                                : 'bg-white border-slate-200 text-slate-500 hover:border-[#26aba4]'
                            }`}
                          >
                            {sub.name}
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => appendSkill({ name: '', level: 1 })}
            className="flex items-center gap-2 border border-dashed border-[#26aba4] rounded-xl px-4 py-2 text-[#26aba4] text-sm font-bold hover:bg-[#e6f7f6] transition-colors"
          >
            <Plus size={14} /> {t.addSkill}
          </button>
        )}
      </SectionCard>

      <SectionCard icon={FileText} title={t.certificationsTitle}>
        <div className="space-y-4" dir="rtl">
          {certFields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-[1fr_auto_auto] gap-3 items-end"
            >
              <FormInput
                label={index === 0 ? t.certificateName : ''}
                placeholder={t.certificateNamePlaceholder}
                {...register(`certifications.${index}.name`)}
              />
              <div className="space-y-2">
                {index === 0 && (
                  <span className="text-xs font-bold text-[#37383B] block px-1">
                    {t.certificateLevel}
                  </span>
                )}
                <Controller
                  name={`certifications.${index}.level`}
                  control={control}
                  render={({ field }) => (
                    <div className="h-14 flex items-center">
                      <StarRating
                        value={field.value ?? 1}
                        onChange={field.onChange}
                      />
                    </div>
                  )}
                />
              </div>
              <button
                type="button"
                onClick={() => removeCert(index)}
                className="h-14 flex items-center text-slate-300 hover:text-red-400 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendCert({ name: '', level: 1 })}
            className="flex items-center gap-2 bg-[#26aba4] hover:bg-[#1f8e88] text-white rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
          >
            <Plus size={16} />
            {t.addCertification}
          </button>
        </div>
      </SectionCard>

      <SectionCard icon={Languages} title={t.languagesTitle}>
        <div className="space-y-4">
          {languageFields.length > 0 && (
            <div className="grid grid-cols-[1fr_auto_auto] gap-3 px-1">
              <span className="text-xs font-bold text-slate-500">
                {t.languageLabel}
              </span>
              <span className="text-xs font-bold text-slate-500 w-[110px]">
                {t.languageLevel}
              </span>
              <span className="w-6" />
            </div>
          )}
          {languageFields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-[1fr_auto_auto] gap-3 items-center"
            >
              {languageOptions.length > 0 ? (
                <div className="flex flex-wrap gap-2 h-14 items-center">
                  {languageOptions.map((lang) => {
                    const isSelected =
                      languagesWatch[index]?.name === lang.name;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => {
                          setValue(`languages.${index}.name`, lang.name);
                          setValue(`languages.${index}.languageId`, lang.id);
                        }}
                        className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-[#26aba4] border-[#26aba4] text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-[#26aba4]'
                        }`}
                      >
                        {lang.name}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <FormInput
                  label=""
                  placeholder={t.languageLabel}
                  {...register(`languages.${index}.name`)}
                />
              )}
              <div className="w-[110px] flex items-center h-14">
                <Controller
                  name={`languages.${index}.level`}
                  control={control}
                  render={({ field }) => (
                    <StarRating
                      value={field.value ?? 1}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
              <button
                type="button"
                onClick={() => removeLang(index)}
                className="text-slate-300 hover:text-red-400 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendLang({ name: '', level: 1 })}
            className="flex items-center gap-2 bg-[#26aba4] hover:bg-[#1f8e88] text-white rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
          >
            <Plus size={16} /> {t.addLanguage}
          </button>
        </div>
      </SectionCard>

      <SectionCard icon={Star} title={t.badgesTitle}>
        <div className="space-y-4">
          {badgesFields.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {badgesFields.map((field, index) => (
                <SkillTag
                  key={field.id}
                  name={badgesWatch[index]?.name || '—'}
                  onRemove={() => removeBadge(index)}
                />
              ))}
            </div>
          )}

          {lookups?.tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {lookups.tags.map((tag) => {
                const alreadySelected = selectedBadgeIds.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    disabled={alreadySelected}
                    onClick={() => {
                      if (!alreadySelected) {
                        appendBadge({
                          tagId: tag.id,
                          name: tag.name,
                        });
                      }
                    }}
                    className={`px-4 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                      alreadySelected
                        ? 'bg-[#26aba4] border-[#26aba4] text-white opacity-60 cursor-not-allowed'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-[#26aba4] hover:text-[#26aba4]'
                    }`}
                  >
                    {tag.name}
                  </button>
                );
              })}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => appendBadge({ tagId: undefined, name: '' })}
              className="flex items-center gap-2 border border-dashed border-[#26aba4] rounded-xl px-4 py-2 text-[#26aba4] text-sm font-bold hover:bg-[#e6f7f6] transition-colors"
            >
              <Plus size={14} /> {t.addBadge}
            </button>
          )}
        </div>
      </SectionCard>

      <SectionCard icon={ImageIcon} title={t.portfolioTitle}>
        <FileUploadGroup
          label={t.portfolioLabel}
          onUrlsChange={(urls) => setPortfolioUrls(urls)}
        />
      </SectionCard>

      <SectionCard icon={LinkIcon} title={t.externalProfilesTitle}>
        <div className="space-y-4" dir="rtl">
          {externalProfileFields.length > 0 && (
            <div className="grid grid-cols-[1.2fr_2fr_auto] gap-3 px-1 text-xs font-bold text-slate-500">
              <span>{t.platformLabel}</span>
              <span>{t.profileLinkLabel}</span>
              <span />
            </div>
          )}

          {externalProfileFields.map((field, index) => {
            const selectedPlatforms = externalProfilesWatch.map(
              (item) => item.platform,
            );
            return (
              <div
                key={field.id}
                className="grid grid-cols-[1.2fr_2fr_auto] gap-3 items-center"
              >
                {platformOptions.length > 0 ? (
                  <Controller
                    name={`externalProfiles.${index}.platform`}
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value ?? ''}
                      >
                        <SelectTrigger className="w-full bg-secondary border-none h-11 sm:h-12 rounded-lg text-sm sm:text-base">
                          <SelectValue placeholder={t.platformPlaceholder} />
                        </SelectTrigger>
                        <SelectContent
                          dir="rtl"
                          className="w-(--radix-select-trigger-width) bg-card border-border"
                          position="popper"
                          sideOffset={4}
                        >
                          {platformOptions.map((option) => {
                            const alreadySelected =
                              selectedPlatforms.includes(option.platform) &&
                              externalProfilesWatch[index]?.platform !==
                                option.platform;
                            return (
                              <SelectItem
                                key={option.platform}
                                value={option.platform}
                                disabled={alreadySelected}
                                className="text-sm sm:text-base hover:bg-primary focus:bg-primary cursor-pointer"
                              >
                                {option.platform}
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    )}
                  />
                ) : (
                  <FormInput
                    label=""
                    placeholder={t.platformNamePlaceholder}
                    {...register(`externalProfiles.${index}.platform` as const)}
                  />
                )}

                <FormInput
                  label=""
                  placeholder={t.profileUrlPlaceholder}
                  dir="ltr"
                  className="h-11!"
                  {...register(`externalProfiles.${index}.profileUrl` as const)}
                />
                <button
                  type="button"
                  onClick={() => removeExternalProfile(index)}
                  className="text-slate-300 hover:text-red-400 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              appendExternalProfile({ platform: '', profileUrl: '' })
            }
            className="flex items-center gap-2 bg-[#26aba4] hover:bg-[#1f8e88] text-white rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
          >
            <Plus size={16} /> {t.addExternalProfile}
          </button>
        </div>
      </SectionCard>

      <div className="flex justify-end pb-4">
        <FormBTN
          type="submit"
          text={t.saveChanges}
          isLoading={isPending}
          className="h-11 px-8 rounded-xl text-base min-w-0"
        />
      </div>
    </form>
  );
}

export default function EditProfileForm({
  profile,
  lookups,
}: EditProfileFormProps) {
  if (profile.role === 'customer') {
    return <CustomerForm profile={profile} />;
  }
  return <WorkerForm profile={profile} lookups={lookups} />;
}
