import { redirect } from 'next/navigation';
import { getWorkerProfileAction } from '@/lib/actions/worker';
import { saveWorkerImageAction } from '@/lib/actions/worker';
import Sidebar from '@/components/profile/side-bar';
import { toggleAvailabilityAction } from '@/lib/actions/user';

import dictionary from '@/dictionaries/ar.json';
import TopActionNavbar from '@/components/top-action-navbar';
import QRCodeModal from '@/components/qr-code-modal';

import WorkerReduxInitializer from '@/components/worker-redux-initializer';

import type { LayoutProps } from '@/types/app';

export default async function WorkerProfileLayout({ children }: LayoutProps) {
  const result = await getWorkerProfileAction();

  if (!result.success || !result.data) {
    redirect('/login');
  }

  const worker = result.data;
  const workerId = worker.userId || worker.id;

  const sidebarProfile = {
    firstName: worker.firstName,
    lastName: worker.lastName,
    jobTitle: worker.jobTitle,
    city: worker.city,
    country: worker.country,
    completionRate: worker.user?.completionRate ?? 0,
    isOnline: worker.user?.isOnline ?? false,
    imageUrl: worker.user?.image ?? undefined,
  };

  async function handleToggleAvailability() {
    'use server';
    const current = await getWorkerProfileAction();
    const isOnline = current.data?.user?.isOnline ?? false;
    return toggleAvailabilityAction(!isOnline);
  }

  async function handleSaveImage(url: string) {
    'use server';
    return saveWorkerImageAction(url);
  }

  const t = dictionary.profileLayouts;

  return (
    <div
      className="min-h-screen bg-[#f4f7f9] flex flex-col"
      dir="rtl"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      <WorkerReduxInitializer worker={worker} />

      <TopActionNavbar
        backLink="/workers"
        shareLink={`/share/worker/${workerId}`}
        settingsLink="/worker-dashboard/profile"
      />

      <div className="container mx-auto px-4 -mt-6 relative z-10 pb-14">
        <div className="flex flex-col lg:flex-row gap-7">
          <div className="lg:w-72 shrink-0">
            <Sidebar
              userType="worker"
              profile={sidebarProfile}
              onToggleAvailability={handleToggleAvailability}
              onSaveImage={handleSaveImage}
            />
          </div>

          <main className="flex-1 min-h-[500px]">{children}</main>
        </div>
      </div>

      <QRCodeModal />
    </div>
  );
}
