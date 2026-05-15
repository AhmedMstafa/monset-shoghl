'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  User,
  Briefcase,
  Bell,
  Settings,
  LogOut,
  FileText,
  Wallet,
  LayoutDashboard,
  MapPin,
  Camera,
  Loader2,
} from 'lucide-react';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { uploadToCloudinary } from '@/lib/cloudinary';

// ── Types ─────────────────────────────────────────────────────────────────────
interface WorkerSidebarProps {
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

// ── Menu Items (worker) ───────────────────────────────────────────────────────
const BASE_PATH = '/worker-dashboard/profile';

const menuItems = [
  { id: 'profile', name: 'الحساب الشخصي', icon: User, path: '' },
  { id: 'proposals', name: 'العروض', icon: Briefcase, path: '/proposals' },
  { id: 'ads', name: 'إعلاناتي', icon: FileText, path: '/ads' },
  {
    id: 'notifications',
    name: 'الاشعارات',
    icon: Bell,
    path: '/notifications',
  },
  { id: 'edit', name: 'تعديل حسابي', icon: User, path: '/edit' },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function WorkerSidebar({
  profile,
  onToggleAvailability,
  onSaveImage,
}: WorkerSidebarProps) {
  const pathname = usePathname();
  const fileRef = useRef<HTMLInputElement>(null);

  const [isOnline, setIsOnline] = useState(profile?.isOnline ?? false);
  const [imageUrl, setImageUrl] = useState(profile?.imageUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [isTogglingAvail, startAvailTransition] = useTransition();

  const completion = profile?.completionRate ?? 0;
  const fullName =
    `${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim();

  // ── Toggle Availability ───────────────────────────────────────────────────
  function handleToggleAvailability() {
    if (!onToggleAvailability) return;
    const prev = isOnline;
    setIsOnline(!prev);
    startAvailTransition(async () => {
      const result = await onToggleAvailability();
      if (!result.success) {
        setIsOnline(prev);
        toast.error(result.message ?? 'فشل تغيير الحالة');
      } else {
        toast.success(!prev ? 'أصبحت متاحاً' : 'أصبحت غير متاح');
      }
    });
  }

  // ── Image Upload ──────────────────────────────────────────────────────────
  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onSaveImage) return;

    setImageUrl(URL.createObjectURL(file));
    setIsUploading(true);

    try {
      const cloudUrl = await uploadToCloudinary(file);
      if (!cloudUrl) throw new Error('لم يتم الحصول على رابط الصورة');

      const result = await onSaveImage(cloudUrl);
      if (!result.success) throw new Error(result.message);

      setImageUrl(cloudUrl);
      toast.success('تم تحديث الصورة بنجاح');
    } catch (err) {
      setImageUrl(profile?.imageUrl);
      toast.error(err instanceof Error ? err.message : 'فشل رفع الصورة');
    } finally {
      setIsUploading(false);
    }
  }

  // ── Active check — exact match للـ profile root ───────────────────────────
  function isActive(path: string) {
    const full = `${BASE_PATH}${path}`;
    if (path === '') return pathname === full || pathname === BASE_PATH + '/';
    return pathname.startsWith(full);
  }

  return (
    <Card className="w-full h-fit sticky top-6 overflow-hidden border-none shadow-lg rounded-2xl">
      {/* ── Profile Header ── */}
      <div
        className="px-5 pt-6 pb-4 bg-white border-b border-slate-100 text-center"
        dir="rtl"
      >
        {/* Avatar */}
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
                title="تغيير الصورة"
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

        {/* Name + job title */}
        <h3 className="font-bold text-lg text-slate-800 mt-3">
          {fullName || 'المستخدم'}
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

        {/* Completion */}
        <div className="mt-4 space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">مكتمل</span>
            <span className="text-blue-600">{completion}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-1.5 rounded-full transition-all duration-700"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        {/* Status toggle */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-slate-400">الحالة</span>
          {onToggleAvailability ? (
            <button
              type="button"
              onClick={handleToggleAvailability}
              disabled={isTogglingAvail}
              title="اضغط لتغيير الحالة"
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
              {isOnline ? 'متاح' : 'غير متاح'}
            </button>
          ) : (
            <span className="flex items-center gap-1.5 text-slate-600 font-medium">
              <span
                className={cn(
                  'w-2 h-2 rounded-full',
                  isOnline ? 'bg-green-500' : 'bg-red-400',
                )}
              />
              {isOnline ? 'متاح' : 'غير متاح'}
            </span>
          )}
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="px-3 pb-5 pt-3 bg-white space-y-0.5" dir="rtl">
        <p className="px-3 py-2 text-xs font-bold text-slate-400 tracking-wider">
          الحساب الشخصي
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
              <Link href={`${BASE_PATH}${item.path}`}>
                <item.icon
                  size={16}
                  className={cn(active ? 'text-blue-600' : 'text-slate-400')}
                />
                <span>{item.name}</span>
              </Link>
            </Button>
          );
        })}

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-10 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl text-sm mt-1"
        >
          <LogOut size={16} />
          <span>تسجيل الخروج</span>
        </Button>
      </div>
    </Card>
  );
}
