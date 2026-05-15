import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getMyCustomerProfileAction } from '@/lib/actions/customer';
import { getWorkerProfileAction } from '@/lib/actions/worker';
import EditProfileForm from '@/components/profile/edit-profile-form';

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
          gender: p.gender,
          nationality: p.nationality,
          country: p.country,
          city: p.city,
          district: p.district ?? null,
          nationalId: p.nationalId ?? null,
          socialLinks: p.socialLinks as Record<string, string> | null,
          email: p.user.email,
          phone: p.user.phone,
        }}
      />
    );
  }

  if (accountType === 'WORKER') {
    const result = await getWorkerProfileAction();
    if (!result.success || !result.data) redirect('/login');

    const p = result.data;

    return (
      <EditProfileForm
        profile={{
          role: 'worker',
          fullName: p.user?.fullName ?? '',
          firstName: p.firstName,
          lastName: p.lastName,
          gender: p.gender,
          nationality: p.nationality,
          country: p.country,
          city: p.city,
          district: p.district ?? null,
          nationalId: p.nationalId ?? null,
          jobTitle: p.jobTitle,
          bio: p.bio,
          socialLinks: null,
          email: p.user?.email,
          phone: p.user?.phone,
          skills: p.workerProfileDetails
            ?.filter((d: any) => d.skillId)
            .map((d: any) => ({
              id: d.id,
              skillId: d.skillId,
              name: d.skill?.name ?? '',
              level: d.skillProficiency ?? 1,
            })),
          certifications: p.workerProfileDetails
            ?.filter((d: any) => d.verificationId)
            .map((d: any) => ({
              name: d.verification?.documentNumber ?? '',
              level: 1,
              date: '',
            })),
          languages: p.workerProfileDetails
            ?.filter((d: any) => d.languageId)
            .map((d: any) => ({
              name: d.language?.name ?? '',
              level: d.languageProficiency ?? 1,
            })),
          portfolioUrls: p.workerProfileDetails
            ?.filter((d: any) => d.portfolioId)
            .map((d: any) => d.portfolio?.url ?? ''),
        }}
      />
    );
  }

  redirect('/login');
}
