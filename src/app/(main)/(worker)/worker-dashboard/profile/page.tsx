import { redirect } from 'next/navigation';
import Link from '@/components/link';
import { getWorkerProfileAction } from '@/lib/actions/worker';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Star,
  Globe,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import dictionary from '@/dictionaries/ar.json';
import type { WorkerDetail, WorkerProfileDetail } from '@/types/worker';

type InfoRow = {
  icon: typeof Mail | typeof Phone | typeof MapPin | null;
  label: string;
  value?: string | null;
  ltr?: boolean;
};

import type {
  WorkerProfileSectionCardProps,
  StarRowProps,
  VerifyItemProps,
} from '@/types/worker';

function SectionCard({
  title,
  children,
  emptyMessage,
  isEmpty = false,
}: WorkerProfileSectionCardProps) {
  return (
    <Card className="p-6 border-none shadow-sm rounded-2xl bg-white" dir="rtl">
      <h2 className="font-bold text-slate-700 text-sm mb-1">{title}</h2>
      <div className="w-8 h-0.5 bg-[#26aba4] mb-5" />
      {isEmpty ? (
        <div className="flex items-center gap-2 text-slate-400 text-sm py-2">
          <AlertCircle size={15} className="shrink-0 text-amber-400" />
          <span>{emptyMessage ?? 'لم تُضف بيانات بعد'}</span>
          <Link
            href="/worker-dashboard/profile/edit"
            className="mr-auto text-xs text-[#26aba4] hover:underline font-semibold shrink-0"
          >
            أضف الآن
          </Link>
        </div>
      ) : (
        children
      )}
    </Card>
  );
}

function StarRow({ value, max = 5 }: StarRowProps) {
  const filled = Math.min(Math.round(value), max);
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'w-4 h-4 rounded-sm',
            i < filled ? 'bg-[#26aba4]' : 'bg-slate-200',
          )}
        />
      ))}
    </div>
  );
}

function VerifyItem({ text, verified }: VerifyItemProps) {
  return (
    <div className="flex items-center justify-end gap-2 text-sm text-slate-600">
      <span>{text}</span>
      <CheckCircle2
        size={17}
        className={verified ? 'text-green-500' : 'text-slate-300'}
      />
    </div>
  );
}

const PLATFORM_LABEL: Record<string, string> = {
  khamsat: 'حراج',
  mostaql: 'مستقل',
  bahr: 'بحر',
  pinterest: 'بنترست',
  fiverr: 'فريق لانسر',
  upwork: 'أب ورك',
  instagram: 'انستقرام',
  twitter: 'تويتر',
  linkedin: 'لينكدإن',
  other: 'أخرى',
};

const PLATFORM_BG: Record<string, string> = {
  khamsat: 'bg-[#1b7a4e]',
  mostaql: 'bg-[#1a5276]',
  bahr: 'bg-[#2980b9]',
  pinterest: 'bg-[#e60023]',
  fiverr: 'bg-[#1dbf73]',
  upwork: 'bg-[#14a800]',
  instagram: 'bg-gradient-to-br from-purple-500 to-pink-500',
  twitter: 'bg-[#1da1f2]',
  linkedin: 'bg-[#0077b5]',
  other: 'bg-slate-500',
};

export default async function WorkerProfilePage() {
  const t = dictionary.workerProfilePage;
  const result = await getWorkerProfileAction();
  if (!result.success || !result.data) redirect('/login');

  const worker = result.data as WorkerDetail;
  const user = worker.user;
  const details = (worker.workerProfileDetails ?? []) as WorkerProfileDetail[];

  const skills = details.filter(
    (d): d is WorkerProfileDetail & { skill: { name: string } } =>
      d.skillId !== null && !!d.skill,
  );
  const certifications = details.filter(
    (
      d,
    ): d is WorkerProfileDetail & {
      verification: { type: string; documentNumber?: string | null };
    } =>
      d.verificationId !== null &&
      !!d.verification &&
      d.verification.type === 'FREELANCE_DOCUMENT',
  );
  const languages = details.filter(
    (d): d is WorkerProfileDetail & { language: { name: string } } =>
      d.languageId !== null && !!d.language,
  );
  const badges = details.filter(
    (
      d,
    ): d is WorkerProfileDetail & {
      tag: { name: string; imageUrl?: string | null };
    } => d.tagId !== null && !!d.tag,
  );

  const extProfiles = details
    .filter((d) => d.workerExternalProfiles?.profileUrl)
    .map(
      (d) =>
        d.workerExternalProfiles as {
          platform: string;
          profileUrl: string;
          logoUrl?: string | null;
        },
    );

  return (
    <div className="space-y-5" dir="rtl">
      <SectionCard title={t.personalInfoTitle}>
        <div className="space-y-3 text-sm">
          {(
            [
              {
                icon: Mail,
                label: t.email,
                value: user?.email,
                ltr: true,
              },
              {
                icon: Phone,
                label: t.phone,
                value: user?.phone,
                ltr: true,
              },
              { icon: MapPin, label: t.country, value: worker.country },
              {
                icon: null,
                label: t.gender,
                value:
                  worker.gender === 'MALE'
                    ? t.male
                    : worker.gender === 'FEMALE'
                      ? t.female
                      : null,
              },
            ] as InfoRow[]
          )
            .filter((row) => row.value)
            .map((row, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b border-slate-50 pb-2 last:border-0 last:pb-0"
              >
                <span
                  className={cn(
                    'text-slate-700 font-semibold',
                    row.ltr && 'text-left',
                  )}
                  dir={row.ltr ? 'ltr' : undefined}
                >
                  {row.value}
                </span>
                <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                  {row.icon && <row.icon size={13} />}
                  {row.label}
                </span>
              </div>
            ))}
        </div>
      </SectionCard>

      <SectionCard
        title={t.aboutMeTitle}
        isEmpty={!worker.bio}
        emptyMessage={t.addBioHint}
      >
        <p className="text-sm text-slate-500 leading-relaxed">{worker.bio}</p>
      </SectionCard>

      <SectionCard
        title={t.skillsTitle}
        isEmpty={skills.length === 0}
        emptyMessage={t.addSkillsHint}
      >
        <div className="flex flex-wrap gap-2">
          {skills.map((d) => (
            <span
              key={d.id}
              className="border border-[#26aba4] text-[#26aba4] text-xs px-4 py-1.5 rounded-lg font-medium"
            >
              {d.skill.name}
              {d.subSkill && (
                <span className="mr-1 text-[#26aba4]/60">
                  / {d.subSkill.name}
                </span>
              )}
            </span>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={t.certificationsTitle}
        isEmpty={certifications.length === 0}
        emptyMessage={t.addCertificationsHint}
      >
        <div className="space-y-3">
          {certifications.map((d) => (
            <div key={d.id} className="flex items-center justify-between">
              <StarRow value={Math.round(d.skillProficiency ?? 3)} />
              <span className="text-sm text-slate-600 font-medium">
                {d.verification?.documentNumber ||
                  d.verification?.email ||
                  (d.verification?.type === 'EMAIL'
                    ? 'البريد الإلكتروني'
                    : 'وثيقة')}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={t.languagesTitle}
        isEmpty={languages.length === 0}
        emptyMessage={t.addLanguagesHint}
      >
        <div className="space-y-3">
          {languages.map((d) => (
            <div key={d.id} className="flex items-center justify-between">
              <StarRow value={Math.round(d.languageProficiency ?? 3)} />
              <span className="text-sm text-slate-600 font-medium">
                {d.language.name}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <SectionCard
          title={t.verificationsTitle}
          isEmpty={false}
          emptyMessage={t.noDataMessage}
        >
          <div className="space-y-3">
            <VerifyItem text={t.verifyEmail} verified={!!user?.email} />
            {worker.nationalId && (
              <VerifyItem text={t.verifyNationalId} verified={true} />
            )}
          </div>
        </SectionCard>

        <SectionCard
          title={t.badgesTitle}
          isEmpty={badges.length === 0}
          emptyMessage={t.badgesEmpty}
        >
          <div className="flex flex-wrap gap-3">
            {badges.map((d) => (
              <div key={d.id} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  {d.tag?.imageUrl ? (
                    <img
                      src={d.tag.imageUrl}
                      alt={d.tag.name ?? 'tag'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Star size={20} className="text-slate-300" />
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-400">
                  {d.tag?.name ?? 'أوسمة'}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title={t.externalProfilesTitle}
        isEmpty={extProfiles.length === 0}
        emptyMessage={t.externalProfilesEmpty}
      >
        <div className="flex flex-wrap gap-3">
          {extProfiles.map((link, i) => {
            const platform = link.platform.toLowerCase();
            const bg = PLATFORM_BG[platform] ?? 'bg-slate-500';
            const label = PLATFORM_LABEL[platform] ?? link.platform;
            return (
              <a
                key={i}
                href={link.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-bold shadow-sm hover:opacity-90 transition-opacity',
                  bg,
                )}
              >
                {link.logoUrl ? (
                  <img
                    src={link.logoUrl}
                    alt={label}
                    className="w-5 h-5 object-contain"
                  />
                ) : (
                  <Globe size={16} />
                )}
                {label}
              </a>
            );
          })}
        </div>
      </SectionCard>

      {(skills.length === 0 || languages.length === 0 || !worker.bio) && (
        <Card
          className="p-5 border-none shadow-sm rounded-2xl bg-[#e6f7f6]"
          dir="rtl"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#26aba4] flex items-center justify-center shrink-0">
                <AlertCircle size={18} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-700 text-sm">
                  أكمل بروفايلك
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  البروفايل المكتمل يزيد فرصك في الحصول على طلبات
                </p>
              </div>
            </div>
            <Button
              asChild
              className="bg-[#26aba4] hover:bg-[#1f8e88] text-white rounded-xl px-6 gap-2 shrink-0"
            >
              <Link href="/worker-dashboard/profile/edit">
                <Plus size={15} />
                أكمل البيانات
              </Link>
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
