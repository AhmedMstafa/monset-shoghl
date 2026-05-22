'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import dictionary from '@/dictionaries/ar.json';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  Clock,
  DollarSign,
  InboxIcon,
  Loader2,
  Trash2,
  Pencil,
  Plus,
  Image as ImageIcon,
} from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import { deleteAdAction } from '@/lib/actions/ad';
import { toast } from 'sonner';

const t = dictionary.workerAdsManager;

interface Ad {
  id: number;
  title: string;
  description: string;
  price?: number | null;
  isActive: boolean;
  createdAt: string;
  category?: { name: string } | null;
  attachments?: { url: string; type: string }[];
  worker?: {
    firstName: string;
    lastName: string;
    city?: string | null;
    country?: string | null;
    ratingQuality?: number;
    user?: { image?: string | null };
  };
}

interface Props {
  ads: Ad[];
}

// ─────────────────────────────────────────────────────────────────────────────
export default function WorkerAdsManager({ ads: initialAds }: Props) {
  const router = useRouter();
  const [ads, setAds] = useState<Ad[]>(initialAds);

  return (
    <div className="space-y-5" dir="rtl">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-[#00b2a9]">
          {t.title} ({ads.length})
        </h2>
        <Button
          onClick={() => router.push('/ad')}
          className="bg-[#00b2a9] hover:bg-[#009e96] text-white rounded-xl px-5 gap-2"
        >
          <Plus size={15} />
          {t.addAd}
        </Button>
      </div>

      {ads.length === 0 ? (
        <EmptyAds onAdd={() => router.push('/worker-dashboard/ads/create')} />
      ) : (
        <div className="space-y-4">
          {ads.map((ad) => (
            <AdCard
              key={ad.id}
              ad={ad}
              onDeleted={(id) =>
                setAds((prev) => prev.filter((a) => a.id !== id))
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyAds({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-slate-400">
      <InboxIcon size={40} strokeWidth={1.2} />
      <p className="text-sm">{t.emptyState}</p>
      <Button
        onClick={onAdd}
        className="bg-[#00b2a9] hover:bg-[#009e96] text-white rounded-xl px-6 gap-2"
      >
        <Plus size={15} />
        {t.addFirstAd}
      </Button>
    </div>
  );
}

function AdCard({
  ad,
  onDeleted,
}: {
  ad: Ad;
  onDeleted: (id: number) => void;
}) {
  const router = useRouter();
  const [isPendingDelete, startDelete] = useTransition();

  const thumbnail = ad.attachments?.find((a) => a.type === 'IMAGE')?.url;
  const location = [ad.worker?.city, ad.worker?.country]
    .filter(Boolean)
    .join('، ');

  function handleDelete() {
    startDelete(async () => {
      const result = await deleteAdAction(ad.id);
      if (result.success) {
        toast.success(t.deleteSuccess);
        onDeleted(ad.id);
      } else {
        toast.error(result.message ?? t.deleteError);
      }
    });
  }

  return (
    <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
      <div className="p-5 flex gap-4">
        <button
          type="button"
          onClick={() => router.push(`/ads/${ad.id}`)}
          className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={ad.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon size={24} className="text-slate-300" />
          )}
        </button>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={cn(
                  'text-xs px-2.5 py-0.5 rounded-full font-semibold',
                  ad.isActive
                    ? 'bg-green-50 text-green-600'
                    : 'bg-slate-100 text-slate-400',
                )}
              >
                {ad.isActive ? t.active : t.inactive}
              </span>
              {ad.category && (
                <span className="text-xs text-slate-400">
                  {ad.category.name}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="icon"
                variant="ghost"
                onClick={() =>
                  router.push(`/worker-dashboard/ads/${ad.id}/edit`)
                }
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-[#00b2a9] hover:bg-[#e6f7f6]"
              >
                <Pencil size={14} />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                disabled={isPendingDelete}
                onClick={handleDelete}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50"
              >
                {isPendingDelete ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Trash2 size={14} />
                )}
              </Button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push(`/ads/${ad.id}`)}
            className="font-semibold text-slate-800 text-sm truncate hover:text-[#00b2a9] transition-colors text-right w-full"
          >
            {ad.title}
          </button>
          <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
            {ad.description}
          </p>

          {/* footer */}
          <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap pt-1">
            {ad.price && (
              <span className="flex items-center gap-1">
                <DollarSign size={11} />
                {`${ad.price} ${t.currency}`}
              </span>
            )}
            {location && (
              <span className="flex items-center gap-1">
                <MapPin size={11} />
                {location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {timeAgo(ad.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
