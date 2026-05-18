'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone, CheckCircle, Clock } from 'lucide-react';
import dictionary from '@/dictionaries/ar.json';
import { getWorkerDetailByIdAction } from '@/lib/actions/worker';
import { getAllAdsAction } from '@/lib/actions/ad';
import TopActionNavbar from '@/components/top-action-navbar';

function GridBlocks({ level }: { level: number }) {
  const filled = Math.min(Math.max(Math.round(level) * 2, 0), 10);
  return (
    <div className="grid grid-cols-5 gap-[3px] w-[90px]" dir="ltr">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className={`h-2 rounded-[2px] ${i < filled ? 'bg-[#00bfa5]' : 'bg-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function WorkerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = dictionary.workers;
  const { id } = use(params);
  const workerId = Number(id);

  const [worker, setWorker] = useState<any>(null);
  const [workerAds, setWorkerAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workerId || isNaN(workerId)) return;

    Promise.all([getWorkerDetailByIdAction(workerId), getAllAdsAction()]).then(
      ([workerRes, adsRes]) => {
        if (workerRes.success && workerRes.data) {
          setWorker(workerRes.data);
        }
        if (adsRes.success && Array.isArray(adsRes.data)) {
          setWorkerAds(
            adsRes.data.filter((ad: any) => ad.worker?.userId === workerId),
          );
        }
        setLoading(false);
      },
    );
  }, [workerId]);

  if (loading) {
    return (
      <div
        className="min-h-screen bg-[#f4f6f8] flex items-center justify-center"
        dir="rtl"
        style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif" }}
      >
        <div className="animate-pulse text-[#00bfa5] text-sm font-bold">
          {t.loadingPage}
        </div>
      </div>
    );
  }

  if (!worker) {
    return (
      <div
        className="min-h-screen bg-[#f4f6f8] flex items-center justify-center"
        dir="rtl"
        style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif" }}
      >
        <p className="text-gray-400 text-sm">{t.notFoundWorker}</p>
      </div>
    );
  }

  const name =
    worker.user?.fullName || `${worker.firstName} ${worker.lastName}`;
  const jobTitle = worker.jobTitle || '';
  const city = worker.city || '';
  const district = worker.district || '';
  const country = worker.country || 'السعودية';
  const location = district ? `${city}، ${district}` : city;
  const fullLocation = `${country}، ${location}`;
  const completion = worker.user?.completionRate ?? 0;

  const totalClients = worker.totalClients ?? 0;
  const completedJobs = worker.completedJobs ?? 0;
  const ratingQuality = worker.ratingQuality ?? 0;
  const reviewCount = worker.reviewsList?.length ?? 0;

  const details: any[] = worker.workerProfileDetails ?? [];

  const skillsList: { name: string }[] =
    worker.skills?.length > 0
      ? worker.skills
      : details.filter((d) => d.skill).map((d) => d.skill);

  const certsList: { name: string; level: number }[] = details
    .filter((d) => d.verification?.documentNumber)
    .map((d) => ({
      name: d.verification.documentNumber as string,
      level: Math.min(Math.max(Math.round(d.skillProficiency ?? 3), 1), 5),
    }));

  const languagesList: { name: string; level: number }[] = details
    .filter((d) => d.language?.name)
    .map((d) => ({
      name: d.language.name as string,
      level: Math.min(Math.max(Math.round(d.languageProficiency ?? 3), 1), 5),
    }));

  const verifications = [
    { label: 'البريد الالكتروني', ok: !!worker.user?.email },
    { label: 'وثيقة العمل الحر', ok: !!worker.nationalId },
    { label: 'رقم الجوال', ok: !!worker.user?.phone },
    { label: 'الهوية الوطنية', ok: !!worker.nationalId },
  ];

  const badgeIcons = ['🏆', '📅', '⭐'];
  const badges: { name: string; icon: string }[] = details
    .filter((d) => d.tag?.name)
    .slice(0, 3)
    .map((d, i) => ({
      name: d.tag.name as string,
      icon: badgeIcons[i] ?? '🏅',
    }));

  const extProfiles: {
    platform: string;
    profileUrl: string;
    logoUrl?: string;
  }[] = details
    .filter((d) => d.workerExternalProfiles?.platform)
    .map((d) => d.workerExternalProfiles);

  const portfolioImages: { url: string; title?: string }[] = details
    .filter((d) => d.portfolio?.url)
    .map((d) => d.portfolio);

  const platformColors: Record<string, { bg: string; text: string }> = {
    حراج: { bg: '#e3f2fd', text: '#1565c0' },
    مستقل: { bg: '#e8f5e9', text: '#2e7d32' },
    كاسبر: { bg: '#fff3e0', text: '#e65100' },
    بحر: { bg: '#f3e5f5', text: '#6a1b9a' },
    فريلانسر: { bg: '#fce4ec', text: '#c62828' },
    بياسته: { bg: '#e8eaf6', text: '#283593' },
  };

  return (
    <div
      className="min-h-screen bg-[#f4f6f8] pb-16"
      dir="rtl"
      style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif" }}
    >
      <TopActionNavbar
        title={t.detailTitle}
        backLink="/workers"
        shareLink={`/share/worker/${workerId}`}
        settingsLink="/worker-dashboard/profile"
      />

      <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-5 items-start">
          <div className="w-full md:w-[260px] flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="flex flex-col items-center pt-5 pb-4 px-4">
                <div className="relative mb-3">
                  <div className="w-[85px] h-[85px] rounded-xl overflow-hidden border-4 border-white shadow-md bg-gray-100 flex items-center justify-center">
                    {worker.user?.image ? (
                      <img
                        src={worker.user.image}
                        alt={name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-300 text-3xl">👤</span>
                    )}
                  </div>
                  {worker.user?.isOnline && (
                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>

                {/* الاسم */}
                <div className="flex items-center gap-1.5 justify-center mb-0.5">
                  <span className="font-bold text-gray-800 text-[15px]">
                    {name}
                  </span>
                  {worker.nationality && (
                    <img
                      src="https://flagcdn.com/sa.svg"
                      alt="sa"
                      className="w-5 h-3.5 rounded-sm object-cover"
                    />
                  )}
                </div>

                {jobTitle && (
                  <p className="text-gray-400 text-xs mb-1">{jobTitle}</p>
                )}

                {fullLocation && (
                  <div className="flex items-center gap-1 text-gray-400 text-[11px] mb-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{fullLocation}</span>
                  </div>
                )}

                {worker.user?.email && (
                  <p className="text-gray-400 text-[11px] mb-0.5 flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {worker.user.email}
                  </p>
                )}

                {worker.user?.phone && (
                  <p className="text-gray-400 text-[11px] mb-2 flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {worker.user.phone}
                  </p>
                )}

                <p className="text-gray-300 text-[10px]">
                  {t.lastSeen} منذ 55 دقيقة
                </p>

                <div className="w-full mt-3">
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#00bfa5] h-full rounded-full transition-all"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                  <p className="text-center text-gray-400 text-[11px] mt-1">
                    {completion}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 border-t border-gray-100">
                {[
                  {
                    val: totalClients,
                    label: t.stats.clients,
                  },
                  {
                    val: completedJobs,
                    label: t.stats.requestsResponse,
                  },
                  {
                    val: completedJobs,
                    label: t.stats.doneNotices,
                  },
                  {
                    val:
                      ratingQuality > 0
                        ? `${ratingQuality.toFixed(1)}(${reviewCount})`
                        : '—',
                    label: t.stats.reviews,
                    teal: true,
                  },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center py-3 border-l border-gray-100 last:border-l-0 px-1"
                  >
                    <span
                      className={`text-xs font-bold ${s.teal ? 'text-[#00bfa5]' : 'text-gray-700'}`}
                    >
                      {s.val}
                    </span>
                    <span className="text-gray-400 text-[8px] text-center leading-tight mt-0.5">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-4 py-3 border-t border-gray-100">
                <p className="text-gray-600 text-xs font-semibold text-right mb-2">
                  {t.contactTitle}
                </p>
                <div className="flex gap-2 justify-end">
                  {[
                    { icon: '💬', label: t.actionButtons.chat, teal: true },
                    { icon: '📞', label: t.actionButtons.phone },
                    { icon: '✉️', label: t.actionButtons.email },
                    { icon: '💬', label: t.actionButtons.message },
                  ].map((c, i) => (
                    <button
                      key={i}
                      className={`px-2 py-1.5 rounded-lg border text-xs flex items-center gap-1 transition-colors ${
                        i === 0
                          ? 'bg-[#00bfa5] text-white border-[#00bfa5] hover:bg-[#00a894]'
                          : 'border-gray-200 text-gray-500 hover:border-[#00bfa5] hover:text-[#00bfa5]'
                      }`}
                    >
                      {c.icon}
                      {c.label && <span>{c.label}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {skillsList.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-100">
                  <p className="text-gray-600 text-xs font-semibold text-right mb-2">
                    {t.specialtiesTitle}
                  </p>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {skillsList.map((s, i) => (
                      <span
                        key={i}
                        className="border border-[#00bfa5] text-[#00bfa5] text-[10px] px-2 py-0.5 rounded-full"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {certsList.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-100">
                  <p className="text-gray-600 text-xs font-semibold text-right mb-3">
                    {t.certificationsTitle}
                  </p>
                  <div className="space-y-2.5">
                    {certsList.map((c, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between"
                      >
                        <GridBlocks level={c.level} />
                        <span className="text-gray-600 text-xs">{c.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {languagesList.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-100">
                  <p className="text-gray-600 text-xs font-semibold text-right mb-3">
                    {t.languagesTitle}
                  </p>
                  <div className="space-y-2.5">
                    {languagesList.map((l, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between"
                      >
                        <GridBlocks level={l.level} />
                        <span className="text-gray-600 text-xs">{l.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-4 py-3 border-t border-gray-100">
                <p className="text-gray-600 text-xs font-semibold text-right mb-2">
                  {t.verificationsTitle}
                </p>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                  {verifications.map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-end gap-1"
                    >
                      <span className="text-gray-500 text-[10px]">
                        {v.label}
                      </span>
                      <CheckCircle
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          v.ok
                            ? 'text-[#00bfa5] fill-[#00bfa5]/10'
                            : 'text-gray-300'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {badges.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-100">
                  <p className="text-gray-600 text-xs font-semibold text-right mb-3">
                    {t.badgesTitle}
                  </p>
                  <div className="flex gap-3 justify-end">
                    {badges.map((b, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-11 h-11 bg-amber-50 rounded-full flex items-center justify-center text-xl border border-amber-100">
                          {b.icon}
                        </div>
                        <span className="text-gray-400 text-[10px] mt-1">
                          {b.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {extProfiles.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-100">
                  <p className="text-gray-600 text-xs font-semibold text-right mb-3">
                    {t.externalProfilesTitle}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {extProfiles.map((ep, i) => {
                      const colors = platformColors[ep.platform] || {
                        bg: '#f5f5f5',
                        text: '#555',
                      };
                      return (
                        <a
                          key={i}
                          href={ep.profileUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-[10px] font-bold border border-gray-100 hover:shadow-sm transition-shadow"
                          style={{
                            backgroundColor: colors.bg,
                            color: colors.text,
                          }}
                        >
                          {ep.logoUrl ? (
                            <img
                              src={ep.logoUrl}
                              alt={ep.platform}
                              className="w-7 h-7 object-contain"
                            />
                          ) : (
                            ep.platform
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-4 w-full">
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#00bfa5] pb-1.5 inline-block mb-4">
                {t.aboutMeTitle}
              </h2>
              <p className="text-gray-500 text-sm text-right leading-loose">
                {worker.bio || t.noBio}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-5">
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#00bfa5] pb-1.5 inline-block mb-4">
                {t.portfolioTitle}
              </h2>
              {portfolioImages.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {portfolioImages.map((img, i) => (
                    <div
                      key={i}
                      className="rounded-xl overflow-hidden aspect-video bg-gray-100 border border-gray-100"
                    >
                      <img
                        src={img.url}
                        alt={img.title || ''}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm text-right">
                  لا توجد صور أعمال مضافة.
                </p>
              )}
            </div>
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#00bfa5] pb-1.5 inline-block mb-4">
                {t.myAdsTitle}
              </h2>
              {workerAds.length === 0 ? (
                <p className="text-gray-400 text-sm text-right">
                  لا توجد إعلانات حالياً.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {workerAds.map((ad: any) => (
                    <Link
                      key={ad.id}
                      href={`/ads/${ad.id}`}
                      className="block border border-gray-100 rounded-xl overflow-hidden hover:shadow-md hover:border-teal-200 transition-all"
                    >
                      <div className="h-[100px] bg-gray-100">
                        {ad.attachments?.[0]?.url ? (
                          <img
                            src={ad.attachments[0].url}
                            alt={ad.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 flex items-center justify-center">
                            <span className="text-white/40 text-2xl">🖥</span>
                          </div>
                        )}
                      </div>

                      <div className="p-3">
                        <h3 className="text-gray-800 font-bold text-sm text-right line-clamp-1 mb-1">
                          {ad.title}
                        </h3>
                        <p className="text-gray-400 text-xs text-right leading-relaxed line-clamp-2 mb-2">
                          {ad.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-gray-400 text-xs">
                            <Clock className="w-3 h-3" />
                            <span>
                              {ad.createdAt
                                ? new Date(ad.createdAt).toLocaleDateString(
                                    'ar-EG',
                                    {
                                      month: 'short',
                                      day: 'numeric',
                                    },
                                  )
                                : '—'}
                            </span>
                          </div>
                          {ad.price != null && (
                            <span className="text-[#00bfa5] font-bold text-xs flex items-center gap-1">
                              💰 {ad.price} ريال
                            </span>
                          )}
                        </div>
                        {ad.category?.name && (
                          <span className="mt-2 inline-block text-[10px] border border-[#00bfa5] text-[#00bfa5] px-2 py-0.5 rounded-full">
                            {ad.category.name}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
