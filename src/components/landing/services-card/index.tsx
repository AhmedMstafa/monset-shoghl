import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, MapPin } from 'lucide-react';
import { timeAgo } from '@/lib/utils';

interface ServiceCardProps {
  ad: {
    id: number;
    title: string;
    description: string;
    price: number;
    createdAt: string | Date;
    attachments?: { url: string; type: string }[];
    category?: { name: string };
    worker?: {
      firstName?: string;
      lastName?: string;
      city?: string;
      user?: { image?: string };
      reviews?: { rating: number }[];
    };
  };
}

export default function ServiceCard({ ad }: ServiceCardProps) {
  const reviews = ad.worker?.reviews || [];
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const thumbnail =
    ad.attachments?.[0]?.url ||
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400';

  const workerName =
    [ad.worker?.firstName, ad.worker?.lastName].filter(Boolean).join(' ') ||
    'مشتغل';

  return (
    <Link
      href={`/ads/${ad.id}`}
      className="bg-white rounded-[28px] overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.015)] flex flex-col group hover:shadow-md transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-44 w-full bg-gray-50">
        <Image src={thumbnail} alt={ad.title} fill className="object-cover" />
        {avgRating && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold text-amber-500">
            <Star size={10} fill="currentColor" />
            <span>{avgRating}</span>
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2 text-right">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-gray-200 overflow-hidden relative shrink-0">
                {ad.worker?.user?.image ? (
                  <Image
                    src={ad.worker.user.image}
                    alt={workerName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#1EAAAD]/20 flex items-center justify-center text-[#1EAAAD] text-[8px] font-black">
                    {ad.worker?.firstName?.[0] || 'م'}
                  </div>
                )}
              </div>
              <span className="font-bold text-gray-700 text-[11px]">
                {workerName}
              </span>
            </div>
            {ad.category?.name && (
              <span className="text-[9px] bg-slate-100 px-2 py-0.5 rounded-full font-medium text-gray-500">
                {ad.category.name}
              </span>
            )}
          </div>

          <h4 className="font-extrabold text-gray-800 text-xs leading-snug line-clamp-1">
            {ad.title}
          </h4>
          <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed font-medium">
            {ad.description}
          </p>
        </div>

        <div className="flex items-center justify-between text-[10px] pt-3 border-t border-gray-50 text-gray-400 font-medium">
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-[#1EAAAD]" />
            <span>{timeAgo(ad.createdAt)}</span>
          </div>
          {ad.worker?.city && (
            <div className="flex items-center gap-1">
              <MapPin size={11} className="text-gray-400" />
              <span>{ad.worker.city}</span>
            </div>
          )}
          <div className="font-black text-gray-800">
            <span className="text-xs text-[#1EAAAD] font-black">
              {ad.price}
            </span>{' '}
            ريال
          </div>
        </div>
      </div>
    </Link>
  );
}
