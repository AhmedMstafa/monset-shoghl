import { auth } from '@/lib/auth';
import AdsClient from '@/components/ads/ads-client';
import type { AdSummary, Category } from '@/types/ad';

import { getAllAdsAction, getCategoriesAction } from '@/lib/actions/ad';
export default async function AdsPage() {
  const session = await auth();

  const [adsRes, catsRes] = await Promise.all([
    getAllAdsAction(),
    getCategoriesAction(),
  ]);

  return (
    <AdsClient
      ads={(adsRes.data as AdSummary[]) ?? []}
      categories={(catsRes.data as Category[]) ?? []}
      currentUserId={session?.user?.id ?? null}
      accountType={
        (session?.user?.accountType as 'WORKER' | 'CUSTOMER') ?? null
      }
    />
  );
}
