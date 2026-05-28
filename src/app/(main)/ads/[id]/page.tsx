import { notFound } from 'next/navigation';
import Link from '@/components/link';
import {
  MapPin,
  Star,
  Clock,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  Flag,
  ChevronLeft,
} from 'lucide-react';
import AdImagesSlider from '@/components/centered-slides';
import Image from 'next/image';
import SimilarAds from '@/components/ads/similar-ads';
import { timeAgo } from '@/lib/utils';
import ar, { adsPage } from '@/dictionaries/ar.json';
import { getAdDetailsAction, getSimilarAdsAction } from '@/lib/actions/ad';
import { auth } from '@/lib/auth';
import StartConversationButton from '@/components/messages/start-conversation-button';
import type { AdDetail, AdSummary } from '@/types/ad';
import type { AdPageProps } from '@/types/page';

export default async function AdPage({ params }: AdPageProps) {
  const adId = Number((await params).id);

  const [adRes, session] = await Promise.all([
    getAdDetailsAction(adId),
    auth(),
  ]);

  if (!adRes.success || !adRes.data) {
    notFound();
  }

  const ad = adRes.data as AdDetail;

  const similarRes = await getSimilarAdsAction(ad.categoryId ?? 0, adId);
  const similarAds = (similarRes.data as AdSummary[]) || [];

  const reviews = ad.worker?.reviews || [];
  const avgRating = reviews.length
    ? (
        reviews.reduce((s: number, r) => s + r.rating, 0) / reviews.length
      ).toFixed(1)
    : '0';

  const workerUserId = ad.worker?.userId;
  const currentUserId = session?.user?.id ? parseInt(session.user.id) : null;
  const isOwnAd = currentUserId && currentUserId === workerUserId;

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center justify-between mb-8 text-gray-400 text-[11px]">
          <div className="flex items-center gap-1">
            <span>{adsPage.breadcrumbAds}</span>
            <ChevronLeft className="w-3 h-3" />
            <span>{ad.category?.name}</span>
          </div>
          <Link
            href="#"
            className="flex items-center gap-1 text-cyan-500 font-bold"
          >
            {adsPage.nextAd} <ChevronLeft className="w-3 h-3" />
          </Link>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
          <div className="flex gap-4 items-center">
            <div className="relative h-16 w-16">
              <Image
                src={ad.worker?.user?.image || '/images/user.svg'}
                className="rounded-2xl object-cover"
                alt={ad.worker?.firstName || 'User'}
                fill
                sizes="64px"
                priority
              />
              {ad.worker?.user?.isOnline && (
                <span className="absolute bottom-0 left-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold">
                  {ad.worker?.firstName} {ad.worker?.lastName}
                </h1>
                <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded">
                  {adsPage.verified}
                </span>
              </div>
              <p className="text-xs text-gray-700 font-bold">
                {ad.worker?.jobTitle}
              </p>
              <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                <MapPin className="w-3 h-3" />
                <span>{ad.worker?.city}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-xs font-bold">
              <span>
                {avgRating}({reviews.length})
              </span>
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-gray-400">80%</span>
              <div className="w-20 h-1 bg-gray-100 rounded-full flex flex-row-reverse">
                <div className="bg-cyan-500 h-full w-[80%]" />
              </div>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-gray-400 mt-2">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {timeAgo(ad.createdAt)}
              </span>
              <span className="text-cyan-500 font-black">
                {ad.price} {ar.ad.currency}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6 text-right">
          <h2 className="text-sm font-bold mb-2">{adsPage.details}</h2>
          <p className="text-gray-400 text-[11px] leading-relaxed">
            {ad.description}
          </p>
        </div>

        <AdImagesSlider attachments={ad.attachments} />

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mt-8 mb-12">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-50 text-red-400 text-[11px]">
            <Flag className="w-3.5 h-3.5" /> {adsPage.report}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-50 text-cyan-400 text-[11px]">
            <Share2 className="w-3.5 h-3.5" /> {adsPage.share}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-50 text-cyan-400 text-[11px]">
            <Heart className="w-3.5 h-3.5" /> {adsPage.favorite}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-50 text-cyan-400 text-[11px]">
            <Phone className="w-3.5 h-3.5" /> {adsPage.call}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-50 text-cyan-600 text-[11px]">
            <MessageCircle className="w-3.5 h-3.5" /> {adsPage.whatsapp}
          </button>

          {/* زرار المراسلة — بيظهر بس لو مش صاحب الإعلان وعنده session */}
          {!isOwnAd && session?.user && workerUserId && (
            <StartConversationButton
              recipientId={workerUserId}
              label={adsPage.sendMessage}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-500 text-cyan-500 text-[11px] h-auto font-normal"
              variant="outline"
            />
          )}

          {/* لو مش متسجل — رابط للدخول */}
          {!session?.user && (
            <Link
              href={`/login?redirect=/ads/${adId}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-500 text-cyan-500 text-[11px]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {adsPage.sendMessage}
            </Link>
          )}
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-3xl p-6 mb-12 border border-gray-100 shadow-sm relative">
          <p className="text-[10px] text-gray-400 mb-3 text-right">
            {adsPage.askPlaceholder}
          </p>
          <textarea className="w-full bg-transparent outline-none text-right text-xs min-h-20 resize-none" />
          <button className="bg-gray-400 text-white px-10 py-2 rounded-xl text-xs mt-4">
            {adsPage.send}
          </button>
        </div>

        <SimilarAds ads={similarAds} />
      </div>
    </div>
  );
}
