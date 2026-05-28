import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getMyCustomerProfileAction } from '@/lib/actions/customer';
import { getWorkerProfileAction } from '@/lib/actions/worker';
import EditProfileForm from '@/components/profile/edit-profile-form';
import type { WorkerProfileDetail, WorkerDetail } from '@/types/worker';

export default async function EditPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const accountType = session.user.accountType;

  if (accountType === 'CUSTOMER') {
    const result = await getMyCustomerProfileAction();
    if (!result.success || !result.data) redirect('/login');

    const p = result.data;

    return (
      <EditProfileForm
        profile={{
          role: 'customer',
          firstName: p.firstName,
          lastName: p.lastName,
          gender: (p.gender as 'MALE' | 'FEMALE' | undefined) || undefined,
          nationality: p.nationality || '',
          country: p.country || '',
          city: p.city || '',
          district: p.district ?? null,
          nationalId: p.nationalId ?? null,
          socialLinks: p.socialLinks as Record<string, string> | null,
          email: p.user?.email ?? undefined,
          phone: p.user?.phone ?? undefined,
        }}
      />
    );
  }

  if (accountType === 'WORKER') {
    const result = await getWorkerProfileAction();
    if (!result.success || !result.data) redirect('/login');

    const p = result.data as WorkerDetail;
    const details = (p.workerProfileDetails ?? []) as WorkerProfileDetail[];

    return (
      <EditProfileForm
        profile={{
          role: 'worker',
          fullName: p.user?.fullName ?? '',
          firstName: p.firstName,
          lastName: p.lastName,
          gender: (p.gender as 'MALE' | 'FEMALE' | undefined) || undefined,
          nationality: p.nationality || '',
          country: p.country || '',
          city: p.city || '',
          district: p.district ?? null,
          nationalId: p.nationalId ?? null,
          jobTitle: p.jobTitle,
          bio: p.bio,
          socialLinks: null,
          email: p.user?.email ?? undefined,
          phone: p.user?.phone ?? undefined,
          skills: details
            .filter(
              (d): d is WorkerProfileDetail & { skill: { name: string } } =>
                !!d.skillId && !!d.skill,
            )
            .map((d) => ({
              id: d.id,
              skillId: d.skillId ?? 0,
              name: d.skill?.name ?? '',
              level: d.skillProficiency ?? 1,
            })),
          certifications: details
            .filter(
              (
                d,
              ): d is WorkerProfileDetail & {
                verification: { documentNumber?: string | null };
              } => !!d.verificationId && !!d.verification,
            )
            .map((d) => ({
              name: d.verification?.documentNumber ?? '',
              level: 1,
              date: '',
            })),
          languages: details
            .filter(
              (d): d is WorkerProfileDetail & { language: { name: string } } =>
                !!d.languageId && !!d.language,
            )
            .map((d) => ({
              name: d.language?.name ?? '',
              level: d.languageProficiency ?? 1,
            })),
          portfolioUrls: details
            .filter(
              (d): d is WorkerProfileDetail & { portfolio: { url: string } } =>
                !!d.portfolioId && !!d.portfolio?.url,
            )
            .map((d) => d.portfolio?.url ?? ''),
        }}
      />
    );
  }

  redirect('/login');
}
