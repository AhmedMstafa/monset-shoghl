'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ChevronDown,
  Clock,
  MapPin,
  Star,
  Filter,
  ChevronLeft,
} from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import Image from 'next/image';
import ar from '@/dictionaries/ar.json';

type Category = { id: number; name: string };

type Ad = {
  id: number;
  title: string;
  description: string;
  price: number | null;
  createdAt: string;
  category: Category | null;
  attachments: { id: number; url: string; type: string }[];
  worker: {
    firstName: string;
    lastName: string;
    jobTitle: string;
    country: string;
    city: string;
    user: { image: string | null; isOnline: boolean };
    reviews: { rating: number }[];
  };
};

type Props = {
  ads: Ad[];
  categories: Category[];
  currentUserId: string | null;
  accountType: 'CUSTOMER' | 'WORKER' | null;
};

function getAvgRating(reviews: { rating: number }[]) {
  if (!reviews.length) return 0;
  return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
}

const ITEMS_PER_PAGE = 8;

export default function AdsClient({ ads, categories }: Props) {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [expandedCategories, setExpandedCategories] = useState(true);
  const [minRating, setMinRating] = useState(0);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [maxReviews, setMaxReviews] = useState(1000);
  const [page, setPage] = useState(1);

  const [usageFilter, setUsageFilter] = useState<string | null>(null);
  const usageOptions = [
    ar.adsList.usageOptions.individuals,
    ar.adsList.usageOptions.companies,
    ar.adsList.usageOptions.lessThanMe,
    ar.adsList.usageOptions.accounts,
    ar.adsList.usageOptions.mostResponsive,
  ];

  function resetFilters() {
    setSearch('');
    setSelectedCategoryId(null);
    setMinRating(0);
    setOnlineOnly(false);
    setMaxPrice(1000);
    setMaxReviews(1000);
    setUsageFilter(null);
    setPage(1);
  }

  const hasActiveFilters =
    search ||
    selectedCategoryId !== null ||
    minRating > 0 ||
    onlineOnly ||
    maxPrice < 1000 ||
    usageFilter;

  const filtered = useMemo(() => {
    return ads.filter((ad) => {
      const matchSearch =
        !search ||
        ad.title.toLowerCase().includes(search.toLowerCase()) ||
        ad.description.toLowerCase().includes(search.toLowerCase()) ||
        `${ad.worker.firstName} ${ad.worker.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchCategory =
        selectedCategoryId === null || ad.category?.id === selectedCategoryId;

      const avg = getAvgRating(ad.worker.reviews);
      const matchRating = minRating === 0 || avg >= minRating;

      const matchOnline = !onlineOnly || ad.worker.user.isOnline;

      const matchPrice = ad.price === null || ad.price <= maxPrice;

      return (
        matchSearch && matchCategory && matchRating && matchOnline && matchPrice
      );
    });
  }, [ads, search, selectedCategoryId, minRating, onlineOnly, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-right">
      <div className="bg-white border-b border-slate-100 py-3 mb-6">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-start gap-2 text-[12px] text-slate-400">
          <span className="hover:text-[#1DB9C3] cursor-pointer transition-colors">
            {ar.adsList.breadcrumbAds}
          </span>
          <ChevronLeft size={14} className="text-slate-300" />
          <span className="text-slate-600 font-medium">
            {ar.adsList.breadcrumbAll}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-5">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-3 text-[14px]">
              {ar.adsList.searchByWorker}
            </h3>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={ar.adsList.searchPlaceholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#FDFDFD] border border-slate-200 rounded-lg pr-10 pl-4 py-2.5 text-xs outline-none focus:border-[#1DB9C3] transition-all"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div
              className="p-4 border-b border-slate-50 bg-[#FDFDFD] flex items-center justify-between cursor-pointer"
              onClick={() => setExpandedCategories(!expandedCategories)}
            >
              <div className="flex items-center gap-2">
                <ChevronDown
                  size={16}
                  className={cn(
                    'text-slate-400 transition-transform',
                    expandedCategories && 'rotate-180',
                  )}
                />
                <Filter size={15} className="text-slate-400" />
              </div>
              <h3 className="font-bold text-slate-800 text-[14px]">
                {ar.adsList.categories}
              </h3>
            </div>

            {expandedCategories && (
              <div className="p-3 max-h-80 overflow-y-auto">
                <label className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer mb-1">
                  <input
                    type="checkbox"
                    checked={selectedCategoryId === null}
                    onChange={() => {
                      setSelectedCategoryId(null);
                      setPage(1);
                    }}
                    className="w-4 h-4 accent-[#1DB9C3]"
                  />
                  <span className="text-[13px] text-slate-700 font-medium">
                    {ar.adsList.all}
                  </span>
                </label>
                {categories.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategoryId === cat.id}
                      onChange={() => {
                        setSelectedCategoryId(
                          selectedCategoryId === cat.id ? null : cat.id,
                        );
                        setPage(1);
                      }}
                      className="w-4 h-4 accent-[#1DB9C3]"
                    />
                    <span className="text-[13px] text-slate-600">
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-3 text-[14px] text-right">
              {ar.adsList.rating}
            </h3>
            <div className="flex flex-row-reverse justify-end gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => {
                    setMinRating(star === minRating ? 0 : star);
                    setPage(1);
                  }}
                  className="text-2xl transition-transform hover:scale-110"
                >
                  <span
                    className={
                      star <= minRating ? 'text-yellow-400' : 'text-slate-200'
                    }
                  >
                    ★
                  </span>
                </button>
              ))}
            </div>
            {minRating > 0 && (
              <p className="text-[11px] text-slate-400 mt-1 text-right">
                {minRating} {ar.adsList.starsOrMore}
              </p>
            )}
          </div>

          {/* متصل */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-3 text-[14px]">
              {ar.adsList.online}
            </h3>
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setOnlineOnly(!onlineOnly);
                  setPage(1);
                }}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200',
                  onlineOnly ? 'bg-[#1DB9C3]' : 'bg-slate-200',
                )}
              >
                <span
                  className={cn(
                    'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200',
                    onlineOnly ? 'translate-x-6' : 'translate-x-1',
                  )}
                />
              </button>
              <span className="text-[12px] text-slate-500">
                {ar.adsList.onlineOnly}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-4 text-[14px]">
              {ar.adsList.priceRange}
            </h3>
            <input
              type="range"
              min={5}
              max={1000}
              step={5}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(+e.target.value);
                setPage(1);
              }}
              className="w-full accent-[#1DB9C3] h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between mt-2 text-[11px] font-bold">
              <span className="text-[#1DB9C3]">
                {ar.adsList.from} 5 {ar.ad.currency}
              </span>
              <span className="text-slate-400 bg-slate-50 px-2 py-1 rounded">
                {ar.adsList.to} {maxPrice} {ar.ad.currency}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-4 text-[14px]">
              {ar.adsList.reviews}
            </h3>
            <input
              type="range"
              min={1}
              max={1000}
              value={maxReviews}
              onChange={(e) => {
                setMaxReviews(+e.target.value);
                setPage(1);
              }}
              className="w-full accent-[#1DB9C3] h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between mt-2 text-[11px] font-bold">
              <span className="text-[#1DB9C3]">{ar.adsList.from} 1</span>
              <span className="text-slate-400 bg-slate-50 px-2 py-1 rounded">
                {ar.adsList.to} {maxReviews}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-3 text-[14px]">
              {ar.adsList.popular}
            </h3>
            <div className="space-y-2">
              {usageOptions.map((opt) => (
                <label
                  key={opt}
                  className="flex items-center justify-between p-1 rounded hover:bg-slate-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={usageFilter === opt}
                    onChange={() => {
                      setUsageFilter(usageFilter === opt ? null : opt);
                      setPage(1);
                    }}
                    className="w-4 h-4 accent-[#1DB9C3]"
                  />
                  <span className="text-[12px] text-slate-600">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-400 text-xs font-bold hover:bg-white hover:text-red-500 hover:border-red-100 transition-all"
            >
              {ar.adsList.resetFilters}
            </button>
          )}
        </aside>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5 px-1">
            <span className="text-[11px] text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
              {ar.adsList.newestFirst}
            </span>
            <h2 className="text-lg font-bold text-slate-800">
              {ar.adsList.breadcrumbAds}{' '}
              <span className="text-slate-400 font-normal text-sm">
                ({filtered.length})
              </span>
            </h2>
          </div>

          {paginated.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-100 py-20 text-center shadow-sm">
              <p className="text-slate-400 font-medium text-sm italic">
                {ar.adsList.noResults}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginated.map((ad) => {
                const avg = getAvgRating(ad.worker.reviews);
                const reviewCount = ad.worker.reviews.length;
                const workerName = `${ad.worker.firstName} ${ad.worker.lastName}`;
                const thumbnail = ad.attachments.find(
                  (a) => a.type === 'IMAGE',
                )?.url;

                return (
                  <div
                    key={ad.id}
                    onClick={() => router.push(`/ads/${ad.id}`)}
                    className="bg-white rounded-xl border border-slate-100 p-4 cursor-pointer hover:border-[#1DB9C3]/40 hover:shadow-md transition-all group flex gap-4"
                  >
                    <div className="relative h-28 w-44 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      {thumbnail ? (
                        <Image
                          src={thumbnail}
                          alt={ad.title}
                          fill
                          priority
                          sizes="176px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-slate-300 text-xs">
                          {ar.adsList.noImage}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col gap-1 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div>
                          <p className="text-[13px] font-bold text-slate-800">
                            {workerName}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {ad.worker.jobTitle}
                          </p>
                        </div>
                        <div className="relative h-9 w-9 overflow-hidden rounded-full bg-slate-100 ring-2 ring-slate-50">
                          {ad.worker.user.image ? (
                            <Image
                              src={ad.worker.user.image}
                              alt={workerName}
                              fill
                              sizes="36px"
                              priority
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-slate-300 text-xs font-bold">
                              {ad.worker.firstName[0]}
                            </div>
                          )}
                          {ad.worker.user.isOnline && (
                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-400 ring-1 ring-white" />
                          )}
                        </div>
                      </div>

                      <h3 className="text-[14px] font-bold text-slate-900 group-hover:text-[#1DB9C3] transition-colors line-clamp-1">
                        {ad.title}
                      </h3>

                      <p className="text-[12px] text-slate-500 line-clamp-2 leading-relaxed">
                        {ad.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between flex-wrap gap-1 pt-1">
                        <div className="flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {timeAgo(ad.createdAt)}
                          </span>
                          {ad.price && (
                            <span className="flex items-center gap-1 text-[#1DB9C3] font-bold bg-[#1DB9C3]/5 px-2 py-0.5 rounded">
                              {ad.price} {ar.ad.currency}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-[11px] text-slate-400">
                            <MapPin className="h-3 w-3" />
                            {ad.worker.city}
                          </span>
                          <div className="flex items-center gap-0.5">
                            <span className="text-[11px] text-slate-500">
                              ({reviewCount})
                            </span>
                            <span className="text-[12px] font-bold text-slate-700">
                              {avg.toFixed(1)}
                            </span>
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center mt-10 gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-9 h-9 rounded-lg bg-white border border-slate-100 text-slate-400 hover:border-[#1DB9C3] hover:text-[#1DB9C3] disabled:opacity-40 transition-all flex items-center justify-center"
              >
                <ChevronLeft size={16} />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    'w-9 h-9 rounded-lg text-sm font-bold transition-all',
                    page === i + 1
                      ? 'bg-[#1DB9C3] text-white shadow-lg shadow-[#1DB9C3]/20'
                      : 'bg-white text-slate-400 border border-slate-100 hover:border-[#1DB9C3] hover:text-[#1DB9C3]',
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-9 h-9 rounded-lg bg-white border border-slate-100 text-slate-400 hover:border-[#1DB9C3] hover:text-[#1DB9C3] disabled:opacity-40 transition-all flex items-center justify-center rotate-180"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
