'use client';

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import dictionary from '@/dictionaries/ar.json';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from '@/components/link';
import {
  User,
  Briefcase,
  Bell,
  Settings,
  LogOut,
  FileText,
  MapPin,
  Camera,
  Loader2,
  CreditCard,
} from 'lucide-react';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { uploadToCloudinary } from '@/lib/cloudinary';
import Logout from '@/components/header/logout';
import { Routs } from '@/constants/enums';

export interface SidebarProps {
  userType: 'customer' | 'worker';
  profile: {
    firstName: string;
    lastName: string;
    jobTitle?: string;
    city?: string;
    country?: string;
    completionRate?: number;
    imageUrl?: string;
    isOnline?: boolean;
  };
  onToggleAvailability?: () => Promise<{ success: boolean; message?: string }>;
  onSaveImage?: (
    url: string,
  ) => Promise<{ success: boolean; message?: string }>;
}

const CUSTOMER_BASE = '/customer-dashboard/profile';
const WORKER_BASE = '/worker-dashboard/profile';
const t = dictionary.profileSidebar;

const CUSTOMER_MENU = [
  { id: 'profile', name: t.account, icon: User, path: '' },
  { id: 'orders', name: t.orders, icon: FileText, path: '/orders' },
  {
    id: 'notifications',
    name: t.notifications,
    icon: Bell,
    path: '/notifications',
  },
  { id: 'edit', name: t.editAccount, icon: Settings, path: '/edit' },
];

const WORKER_MENU = [
  { id: 'profile', name: t.account, icon: User, path: '' },
  { id: 'proposals', name: t.proposals, icon: Briefcase, path: '/proposals' },
  { id: 'ads', name: t.ads, icon: FileText, path: '/ads' },
  {
    id: 'wallet',
    name: t.wallet,
    icon: CreditCard,
    path: '/wallet',
  },
  {
    id: 'notifications',
    name: t.notifications,
    icon: Bell,
    path: '/notifications',
  },
  { id: 'edit', name: t.editAccount, icon: Settings, path: '/edit' },
];

export default function Sidebar({
  userType,
  profile,
  onToggleAvailability,
  onSaveImage,
}: SidebarProps) {
  const pathname = usePathname();
  const fileRef = useRef<HTMLInputElement>(null);

  const [isOnline, setIsOnline] = useState(profile?.isOnline ?? false);
  const [imageUrl, setImageUrl] = useState(profile?.imageUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [isTogglingAvail, startAvailTransition] = useTransition();

  const isWorker = userType === 'worker';
  const basePath = isWorker ? WORKER_BASE : CUSTOMER_BASE;
  const menuItems = isWorker ? WORKER_MENU : CUSTOMER_MENU;
  const completion = profile?.completionRate ?? 0;
  const fullName =
    `${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim();

  function isActive(path: string) {
    const full = `${basePath}${path}`;
    if (path === '') return pathname === full || pathname === basePath + '/';
    return pathname.startsWith(full);
  }

  function handleToggleAvailability() {
    if (!onToggleAvailability) return;
    const prev = isOnline;
    setIsOnline(!prev);
    startAvailTransition(async () => {
      const result = await onToggleAvailability();
      if (!result.success) {
        setIsOnline(prev);
        toast.error(result.message ?? t.statusChangeError);
      } else {
        toast.success(!prev ? t.statusNowAvailable : t.statusNowUnavailable);
      }
    });
  }

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onSaveImage) return;

    setImageUrl(URL.createObjectURL(file));
    setIsUploading(true);

    try {
      const cloudUrl = await uploadToCloudinary(file);
      if (!cloudUrl) throw new Error(t.imageUploadLinkError);

      const result = await onSaveImage(cloudUrl);
      if (!result.success) throw new Error(result.message);

      setImageUrl(cloudUrl);
      toast.success(t.imageUploadSuccess);
    } catch (err) {
      setImageUrl(profile?.imageUrl);
      toast.error(err instanceof Error ? err.message : t.imageUploadError);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <Card className="w-full h-fit sticky top-6 overflow-hidden border-none shadow-lg rounded-2xl">
      <div
        className="px-5 pt-6 pb-4 bg-white border-b border-slate-100 text-center"
        dir="rtl"
      >
        <div className="relative w-24 h-24 mx-auto mb-3">
          <img
            src={imageUrl ?? '/profile-man.png'}
            alt={fullName}
            className="w-full h-full rounded-xl object-cover border-4 border-slate-50 shadow-sm"
          />

          {onSaveImage && (
            <>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={isUploading}
                title={t.changeImage}
                className="absolute inset-0 rounded-xl bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <Loader2 size={20} className="text-white animate-spin" />
                ) : (
                  <Camera size={20} className="text-white" />
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </>
          )}

          <div className="absolute -bottom-2 -left-2 bg-[#004261] p-1.5 rounded-lg text-white border-2 border-white pointer-events-none">
            <User size={13} />
          </div>
        </div>

        <h3 className="font-bold text-lg text-slate-800 mt-3">
          {fullName || t.userFallback}
        </h3>
        {profile?.jobTitle && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {profile.jobTitle}
          </p>
        )}
        {(profile?.city || profile?.country) && (
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1 mt-1">
            <MapPin size={11} />
            {[profile.country, profile.city].filter(Boolean).join('، ')}
          </p>
        )}

        <div className="mt-4 space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">{t.completed}</span>
            <span className="text-blue-600">{completion}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-1.5 rounded-full transition-all duration-700"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-slate-400">{t.status}</span>
          {onToggleAvailability ? (
            <button
              type="button"
              onClick={handleToggleAvailability}
              disabled={isTogglingAvail}
              title={t.toggleStatus}
              className="flex items-center gap-1.5 text-slate-600 font-medium rounded-md px-2 py-0.5 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isTogglingAvail ? (
                <Loader2 size={10} className="animate-spin text-slate-400" />
              ) : (
                <span
                  className={cn(
                    'w-2 h-2 rounded-full',
                    isOnline ? 'bg-green-500' : 'bg-red-400',
                  )}
                />
              )}
              {isOnline ? t.available : t.unavailable}
            </button>
          ) : (
            <span className="flex items-center gap-1.5 text-slate-600 font-medium">
              <span
                className={cn(
                  'w-2 h-2 rounded-full',
                  isOnline ? 'bg-green-500' : 'bg-red-400',
                )}
              />
              {isOnline ? t.available : t.unavailable}
            </span>
          )}
        </div>
      </div>

      <div className="px-3 pb-5 pt-3 bg-white space-y-0.5" dir="rtl">
        <p className="px-3 py-2 text-xs font-bold text-slate-400 tracking-wider">
          {t.sectionTitle}
        </p>
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Button
              key={item.id}
              variant="ghost"
              asChild
              className={cn(
                'w-full justify-start gap-3 h-10 rounded-xl transition-all text-sm',
                active
                  ? 'bg-blue-50 text-blue-700 hover:bg-blue-50 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50',
              )}
            >
              <Link href={`${basePath}${item.path}`}>
                <item.icon
                  size={16}
                  className={cn(active ? 'text-blue-600' : 'text-slate-400')}
                />
                <span>{item.name}</span>
              </Link>
            </Button>
          );
        })}

        <Logout route={`/${Routs.LOGIN}`} />
      </div>
    </Card>
  );
}
