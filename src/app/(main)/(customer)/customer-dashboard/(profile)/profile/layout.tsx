import { redirect } from 'next/navigation';
import {
  getMyCustomerProfileAction,
  saveCustomerImageAction,
} from '@/lib/actions/customer';
import Sidebar from '@/components/profile/side-bar';
import { toggleAvailabilityAction } from '@/lib/actions/user';

import dictionary from '@/dictionaries/ar.json';
import TopActionNavbar from '@/components/top-action-navbar';
import QRCodeModal from '@/components/qr-code-modal';

import CustomerReduxInitializer from '@/components/customer-redux-initializer';

import type { LayoutProps } from '@/types/app';

export default async function ProfileLayout({ children }: LayoutProps) {
  const result = await getMyCustomerProfileAction();

  if (!result.success || !result.data) {
    redirect('/login');
  }

  const profile = result.data;
  const customerId = profile.userId || undefined;

  const sidebarProfile = {
    firstName: profile.firstName ?? '',
    lastName: profile.lastName ?? '',
    city: profile.city ?? undefined,
    country: profile.country ?? undefined,
    completionRate: profile.completionRate ?? 0,
    isOnline: profile.user?.isOnline ?? false,
    imageUrl: profile.user?.image ?? undefined,
  };

  async function handleToggleAvailability() {
    'use server';
    const current = await getMyCustomerProfileAction();
    const isOnline = current.data?.user?.isOnline ?? false;
    return toggleAvailabilityAction(!isOnline);
  }

  async function handleSaveImage(url: string) {
    'use server';
    return saveCustomerImageAction(url);
  }

  const t = dictionary.profileLayouts;

  return (
    <div
      className="min-h-screen bg-[#f4f7f9] flex flex-col"
      dir="rtl"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      <CustomerReduxInitializer customer={profile} />

      <TopActionNavbar
        backLink="/home"
        shareLink={`/share/customer/${customerId}`}
        settingsLink="/customer-dashboard/settings"
      />

      <div className="container mx-auto px-4 -mt-6 relative z-10 pb-14">
        <div className="flex flex-col lg:flex-row gap-7">
          <div className="lg:w-72 shrink-0">
            <Sidebar
              userType="customer"
              profile={sidebarProfile}
              onToggleAvailability={handleToggleAvailability}
              onSaveImage={handleSaveImage}
            />
          </div>

          <main className="flex-1 min-h-125">{children}</main>
        </div>
      </div>

      <QRCodeModal />
    </div>
  );
}
