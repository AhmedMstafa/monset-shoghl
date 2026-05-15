import { redirect } from 'next/navigation';
import {
  getMyCustomerProfileAction,
  saveCustomerImageAction,
} from '@/lib/actions/customer';
import Sidebar from '@/components/profile/side-bar';
import { Button } from '@/components/ui/button';
import { Settings, Share2 } from 'lucide-react';
import { toggleAvailabilityAction } from '@/lib/actions/user';

export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const result = await getMyCustomerProfileAction();

  if (!result.success || !result.data) {
    redirect('/login');
  }

  const profile = result.data;

  const sidebarProfile = {
    firstName: profile.firstName,
    lastName: profile.lastName,
    city: profile.city,
    country: profile.country,
    completionRate: profile.completionRate,
    isOnline: profile.user.isOnline,
    imageUrl: profile.user.image ?? undefined,
  };

  async function handleToggleAvailability() {
    'use server';
    const current = await getMyCustomerProfileAction();
    const isOnline = current.data?.user?.isOnline ?? false;
    return toggleAvailabilityAction(!isOnline);
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] flex flex-col">
      <div className="h-56 bg-[#004261] w-full">
        <div className="container mx-auto px-4 py-5 flex justify-end gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-lg bg-white/10 text-white hover:bg-white/20 border-none w-9 h-9"
          >
            <Share2 size={17} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="rounded-lg bg-white/10 text-white hover:bg-white/20 border-none w-9 h-9"
          >
            <Settings size={17} />
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10 pb-14">
        <div className="flex flex-col lg:flex-row gap-7" dir="rtl">
          <div className="lg:w-72 shrink-0">
            <Sidebar
              userType="customer"
              profile={sidebarProfile}
              onToggleAvailability={handleToggleAvailability}
              onSaveImage={saveCustomerImageAction}
            />
          </div>
          <main className="flex-1 min-h-[500px]">{children}</main>
        </div>
      </div>
    </div>
  );
}
