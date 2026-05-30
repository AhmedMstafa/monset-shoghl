import { redirect } from 'next/navigation';
import { getWorkerProfileAction } from '@/lib/actions/worker';
import { getAllLookupsAction } from '@/lib/actions/lookup';
import EditProfileForm from '@/components/profile/edit-profile-form';

type WorkerDetail = {
  id: number;
  skillId?: number | null;
  skill?: { name: string } | null;
  skillProficiency?: number | null;
  languageId?: number | null;
  language?: { name: string } | null;
  languageProficiency?: number | null;
  tagId?: number | null;
  tag?: { name: string } | null;
  portfolioId?: number | null;
  portfolio?: { url: string } | null;
  verificationId?: number | null;
  verification?: { documentNumber?: string } | null;
  workerExternalProfiles?: {
    id: number;
    platform: string;
    profileUrl: string;
  } | null;
};

type WorkerProfileData = {
  user?: { fullName?: string; email?: string; phone?: string } | null;
  firstName?: string;
  lastName?: string;
  gender?: 'MALE' | 'FEMALE';
  nationality?: string | null;
  country?: string | null;
  city?: string | null;
  district?: string | null;
  nationalId?: string | null;
  categoryId?: number | null;
  jobTitle?: string | null;
  bio?: string | null;
  workerProfileDetails?: WorkerDetail[] | null;
};

type LookupData = {
  categories?: { id: number; name: string }[];
  skills?: {
    id: number;
    name: string;
    subSkills: { id: number; name: string }[];
  }[];
  languages?: { id: number; name: string }[];
  tags?: { id: number; name: string }[];
  workerExternalProfiles?: { platform: string }[];
};

export default async function WorkerEditPage() {
  const [profileResult, lookupsResult] = await Promise.all([
    getWorkerProfileAction(),
    getAllLookupsAction(),
  ]);

  if (!profileResult.success || !profileResult.data) redirect('/login');
  if (!lookupsResult.success) redirect('/login');

  const worker = profileResult.data as WorkerProfileData;
  const lookups = lookupsResult.data as LookupData;
  const details = worker.workerProfileDetails ?? [];

  const skills = details.filter((d) => d.skillId && d.skill);
  const certs = details.filter((d) => d.verificationId && d.verification);
  const languages = details.filter((d) => d.languageId && d.language);
  const badges = details.filter((d) => d.tagId !== null && d.tag);
  const portfolios = details.filter((d) => d.portfolioId && d.portfolio);

  return (
    <EditProfileForm
      profile={{
        role: 'worker',
        fullName: worker.user?.fullName ?? '',
        firstName: worker.firstName ?? '',
        lastName: worker.lastName ?? '',
        gender: worker.gender ?? 'MALE',
        nationality: worker.nationality ?? '',
        country: worker.country ?? '',
        city: worker.city ?? '',
        district: worker.district ?? null,
        nationalId: worker.nationalId ?? null,
        categoryId: worker.categoryId ?? undefined,
        jobTitle: worker.jobTitle ?? '',
        bio: worker.bio ?? '',
        email: worker.user?.email,
        phone: worker.user?.phone,
        skills: skills.map((d) => ({
          id: d.id,
          skillId: d.skillId ?? undefined,
          name: d.skill?.name ?? '',
          level: Math.round(d.skillProficiency ?? 1),
        })),
        certifications: certs.map((d) => ({
          id: d.id,
          name: d.verification?.documentNumber ?? '',
          level: Math.round(d.skillProficiency ?? 1),
          date: '',
        })),
        languages: languages.map((d) => ({
          id: d.id,
          languageId: d.languageId ?? undefined,
          name: d.language?.name ?? '',
          level: Math.round(d.languageProficiency ?? 1),
        })),
        badges: badges.map((d) => ({
          id: d.id,
          tagId: d.tagId ?? undefined,
          name: d.tag?.name ?? '',
        })),
        externalProfiles: details
          .filter((d) => d.workerExternalProfiles?.profileUrl)
          .map((d) => ({
            id: d.workerExternalProfiles?.id,
            detailId: d.id,
            platform: d.workerExternalProfiles?.platform ?? '',
            profileUrl: d.workerExternalProfiles?.profileUrl ?? '',
          })),
        portfolioUrls: portfolios.map((d) => d.portfolio?.url ?? ''),
      }}
      lookups={lookups as any}
    />
  );
}
