import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getMyAdsAction } from '@/lib/actions/ad';
import WorkerAdsManager from '@/components/profile/worker-ads-manager';

export default async function WorkerAdsPage() {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER')
    redirect('/login');

  const result = await getMyAdsAction();
  const ads = result.success ? (result.data ?? []) : [];

  return <WorkerAdsManager ads={ads} />;
}
