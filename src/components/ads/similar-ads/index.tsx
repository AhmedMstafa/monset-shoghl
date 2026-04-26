'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock } from 'lucide-react';
import { timeAgo } from '@/lib/utils';
import ar from '@/dictionaries/ar.json';

interface SimilarAdsProps {
  ads: any[];
}

export default function SimilarAds({ ads }: SimilarAdsProps) {
  if (!ads || ads.length === 0) return null;

  return (
    <div className="mt-12 w-full" dir="rtl">
      <h2 className="text-sm font-bold mb-6 text-right">
        {ar.adDetails.similarAds}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ads.map((ad) => {
          const avgRating = ad.worker.reviews.length
            ? (
                ad.worker.reviews.reduce(
                  (s: number, r: any) => s + r.rating,
                  0,
                ) / ad.worker.reviews.length
              ).toFixed(1)
            : '0';

          return (
            <Link
              href={`/ads/${ad.id}`}
              key={ad.id}
              className="bg-white rounded-4xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={ad.attachments[0]?.url || '/images/placeholder.svg'}
                  alt={ad.title || 'Ad Image'}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-4 flex flex-col grow text-right">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-gray-600">
                    <span>
                      {avgRating} ({ad.worker.reviews.length})
                    </span>
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-800">
                      {ad.worker.firstName} {ad.worker.lastName}
                    </span>
                    <div className="relative w-6 h-6">
                      <Image
                        src={ad.worker.user.image || '/images/user.svg'}
                        alt={ad.worker.firstName}
                        width={24}
                        height={24}
                        className="rounded-full object-cover border border-gray-100"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="text-[11px] font-black text-gray-900 mb-1 line-clamp-1">
                  {ad.title || ad.worker.jobTitle}
                </h3>
                <p className="text-[10px] text-gray-400 line-clamp-2 mb-4 leading-relaxed grow">
                  {ad.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-gray-50 mt-auto">
                  <div className="flex items-center gap-1 text-[9px] text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{timeAgo(ad.createdAt)}</span>
                  </div>
                  <div className="text-cyan-500 font-black text-[10px]">
                    {ad.price} {ar.ad.currency}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
