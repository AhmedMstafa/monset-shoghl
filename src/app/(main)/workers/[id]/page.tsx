'use client';

import { useEffect, useState, use } from 'react';
import { useDispatch } from 'react-redux';
import Link from '@/components/link';
import { MapPin, Mail, Phone, CheckCircle, Clock } from 'lucide-react';
import dictionary from '@/dictionaries/ar.json';
import { workerPage } from '@/dictionaries/ar.json';
import { getWorkerDetailByIdAction } from '@/lib/actions/worker';
import { getAllAdsAction } from '@/lib/actions/ad';
import {
  setCurrentWorker,
  clearCurrentWorker,
} from '@/redux/features/worker-ui-slice';
import TopActionNavbar from '@/components/top-action-navbar';
import QRCodeModal from '@/components/qr-code-modal';
import StartConversationButton from '@/components/messages/start-conversation-button';
import type { AdSummary } from '@/types/ad';
import type {
  WorkerDetail,
  WorkerProfileDetail,
  WorkerGridBlocksProps,
} from '@/types/worker';
import type { WorkerDetailPageProps } from '@/types/page';

function GridBlocks({ level }: WorkerGridBlocksProps) {
  const filled = Math.min(Math.max(Math.round(level) * 2, 0), 10);
  return (
    <div className="grid grid-cols-5 gap-[3px] w-[90px]" dir="ltr">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className={`h-2 rounded-[2px] ${i < filled ? 'bg-[#1EAAAD]' : 'bg-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function WorkerDetailPage({ params }: WorkerDetailPageProps) {
  const t = dictionary.workers;
  const { id } = use(params);
  const workerId = Number(id);
  const dispatch = useDispatch();

  const [worker, setWorker] = useState<WorkerDetail | null>(null);
  const [workerAds, setWorkerAds] = useState<AdSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workerId || isNaN(workerId)) return;

    Promise.all([getWorkerDetailByIdAction(workerId), getAllAdsAction()]).then(
      ([workerRes, adsRes]) => {
        if (workerRes.success && workerRes.data) {
          setWorker(workerRes.data as WorkerDetail);
          const serializableWorkerData = JSON.parse(
            JSON.stringify(workerRes.data),
          );
          dispatch(setCurrentWorker(serializableWorkerData));
        }
        if (adsRes.success && Array.isArray(adsRes.data)) {
          setWorkerAds(
            adsRes.data.filter(
              (ad: AdSummary) => ad.worker?.userId === workerId,
            ),
          );
        }
        loading && setLoading(false);
      },
    );

    return () => {
      dispatch(clearCurrentWorker());
    };
  }, [workerId, dispatch]);

  if (loading) {
    return (
      <div
        className="min-h-screen bg-[#f4f6f8] flex items-center justify-center"
        dir="rtl"
      >
        <div className="animate-pulse text-[#1EAAAD] text-sm font-bold">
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

  const details: WorkerProfileDetail[] = worker.workerProfileDetails ?? [];

  const skillsList: { name: string }[] =
    worker.skills && worker.skills.length > 0
      ? worker.skills
      : details
          .filter(
            (
              d,
            ): d is WorkerProfileDetail & {
              skill: { id: number; name: string };
            } => !!d.skill,
          )
          .map((d) => d.skill);

  const certsList: { name: string; level: number }[] = details
    .filter(
      (
        d,
      ): d is WorkerProfileDetail & {
        verification: { documentNumber: string };
      } => !!d.verification?.documentNumber,
    )
    .map((d) => ({
      name: d.verification.documentNumber,
      level: Math.min(Math.max(Math.round(d.skillProficiency ?? 3), 1), 5),
    }));

  const languagesList: { name: string; level: number }[] = details
    .filter(
      (d): d is WorkerProfileDetail & { language: { name: string } } =>
        !!d.language?.name,
    )
    .map((d) => ({
      name: d.language.name,
      level: Math.min(Math.max(Math.round(d.languageProficiency ?? 3), 1), 5),
    }));

  const verifications = [
    { label: workerPage.verificationEmail, ok: !!worker.user?.email },
    { label: workerPage.verificationFreelance, ok: !!worker.nationalId },
    { label: workerPage.verificationPhone, ok: !!worker.user?.phone },
    { label: workerPage.verificationNationalId, ok: !!worker.nationalId },
  ];

  const badgeIcons = ['🏆', '📅', '⭐'];
  const badges: { name: string; icon: string }[] = details
    .filter(
      (d): d is WorkerProfileDetail & { tag: { name: string } } =>
        !!d.tag?.name,
    )
    .slice(0, 3)
    .map((d, i) => ({
      name: d.tag.name,
      icon: badgeIcons[i] ?? '🏅',
    }));

  const extProfiles: {
    platform: string;
    profileUrl: string;
    logoUrl?: string;
  }[] = details
    .filter(
      (
        d,
      ): d is WorkerProfileDetail & {
        workerExternalProfiles: {
          platform: string;
          profileUrl: string;
          logoUrl?: string;
        };
      } =>
        !!d.workerExternalProfiles?.platform &&
        !!d.workerExternalProfiles?.profileUrl,
    )
    .map((d) => d.workerExternalProfiles);

  const portfolioImages: { url: string; title?: string | null }[] = details
    .filter(
      (
        d,
      ): d is WorkerProfileDetail & {
        portfolio: { url: string; title?: string | null };
      } => !!d.portfolio?.url,
    )
    .map((d) => d.portfolio);

  const platformColors: Record<string, { bg: string; text: string }> = {
    حراج: { bg: '#e3f2fd', text: '#1565c0' },
    مستقل: { bg: '#e8f5e9', text: '#2e7d32' },
    كاسبر: { bg: '#fff3e0', text: '#e65100' },
    بحر: { bg: '#f3e5f5', text: '#6a1b9a' },
    فريلانسر: { bg: '#fce4ec', text: '#c62828' },
    بياسته: { bg: '#e8eaf6', text: '#283593' },
  };

  const recipientUserId = worker.userId ?? worker.user?.id ?? workerId;

  return (
    <div
      className="min-h-screen bg-[#f4f6f8] pb-16 relative"
      dir="rtl"
      style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif" }}
    >
      <TopActionNavbar
        backLink="/workers"
        shareLink={`/share/worker/${workerId}`}
        settingsLink="/worker-dashboard/profile"
      />

      <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-5 items-start">
          <div className="w-full md:w-[290px] shrink-0" dir="rtl">
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] overflow-hidden border border-gray-100">
              <div className="flex flex-col items-center pt-6 pb-5 px-5 text-center">
                <div className="relative mb-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-md bg-gray-50 flex items-center justify-center">
                    {worker.user?.image ? (
                      <img
                        src={worker.user.image}
                        alt={name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-300 text-4xl">👤</span>
                    )}
                  </div>
                  {worker.user?.isOnline && (
                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm" />
                  )}
                </div>

                <div className="flex items-center gap-2 justify-center mb-1 w-full">
                  <span className="font-bold text-gray-800 text-lg tracking-tight truncate max-w-[180px]">
                    {name}
                  </span>
                  {worker.nationality && (
                    <img
                      src="https://flagcdn.com/sa.svg"
                      alt="sa"
                      className="w-5 h-3.5 rounded-sm object-cover shadow-sm shrink-0"
                    />
                  )}
                </div>

                {jobTitle && (
                  <p className="text-[#1EAAAD] font-medium text-xs mb-3 bg-teal-50/60 px-2.5 py-0.5 rounded-full inline-block">
                    {jobTitle}
                  </p>
                )}

                <div className="w-full space-y-1.5 border-t border-b border-gray-50 py-3 my-1">
                  {fullLocation && (
                    <div className="flex items-center gap-2 text-gray-500 text-xs justify-start px-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate">{fullLocation}</span>
                    </div>
                  )}
                  {worker.user?.email && (
                    <div className="flex items-center gap-2 text-gray-500 text-xs justify-start px-1">
                      <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate select-all">
                        {worker.user.email}
                      </span>
                    </div>
                  )}
                  {worker.user?.phone && (
                    <div className="flex items-center gap-2 text-gray-500 text-xs justify-start px-1">
                      <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate select-all" dir="ltr">
                        {worker.user.phone}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 justify-center text-gray-400 text-[11px] mt-2">
                  <Clock className="w-3 h-3 text-gray-300" />
                  <span>
                    {workerPage.lastSeen} {workerPage.since} 55 دقيقة
                  </span>
                </div>

                <div className="w-full mt-4 bg-gray-50 p-2.5 rounded-xl border border-gray-100/50">
                  <div className="flex justify-between items-center mb-1 text-[11px] font-bold text-gray-500">
                    <span>{workerPage.completionRate}</span>
                    <span className="text-[#1EAAAD]">{completion}%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1EAAAD] h-full rounded-full transition-all duration-500"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 border-t border-b border-gray-100 bg-gray-50/30">
                {[
                  { val: totalClients, label: t.stats.clients },
                  { val: completedJobs, label: t.stats.requestsResponse },
                  { val: completedJobs, label: t.stats.doneNotices },
                  {
                    val:
                      ratingQuality > 0 ? `${ratingQuality.toFixed(1)}` : '—',
                    label: t.stats.reviews,
                    teal: true,
                  },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center py-3.5 border-l border-gray-100 last:border-l-0 px-1 text-center"
                  >
                    <span
                      className={`text-sm font-bold tracking-tight ${s.teal ? 'text-[#1EAAAD]' : 'text-gray-700'}`}
                    >
                      {s.val}
                    </span>
                    <span className="text-gray-400 text-[9px] leading-tight mt-1 px-0.5">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-4 py-4">
                <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                  <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                  {workerPage.contact}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <StartConversationButton
                    recipientId={recipientUserId}
                    label={workerPage.chat}
                    className="py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 bg-[#1EAAAD] text-white border-[#1EAAAD] shadow-sm hover:bg-[#199295] col-span-2"
                  />
                  {[
                    { icon: '📞', label: workerPage.phone },
                    { icon: '✉️', label: workerPage.email },
                  ].map((c, i) => (
                    <button
                      key={i}
                      className="py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 border bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                    >
                      <span className="text-sm">{c.icon}</span>
                      <span className="truncate">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {skillsList.length > 0 && (
                <div className="px-4 py-4 border-t border-gray-50">
                  <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                    <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                    {workerPage.specialties}
                  </p>
                  <div className="flex flex-wrap gap-1.5 justify-start">
                    {skillsList.map((s, i) => (
                      <span
                        key={i}
                        className="bg-teal-50/40 border border-teal-100 text-[#1EAAAD] text-[11px] font-medium px-3 py-1 rounded-xl"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {certsList.length > 0 && (
                <div className="px-4 py-4 border-t border-gray-50">
                  <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                    <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                    {workerPage.certifications}
                  </p>
                  <div className="space-y-3">
                    {certsList.map((c, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-gray-600 text-xs font-medium truncate max-w-[140px] text-right">
                          {c.name}
                        </span>
                        <GridBlocks level={c.level} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {languagesList.length > 0 && (
                <div className="px-4 py-4 border-t border-gray-50">
                  <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                    <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                    {workerPage.languages}
                  </p>
                  <div className="space-y-3">
                    {languagesList.map((l, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-gray-600 text-xs font-medium truncate max-w-[140px] text-right">
                          {l.name}
                        </span>
                        <GridBlocks level={l.level} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-4 py-4 border-t border-gray-50 bg-gray-50/20">
                <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                  <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                  {workerPage.verifications}
                </p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {verifications.map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 justify-start"
                    >
                      <CheckCircle
                        className={`w-4 h-4 shrink-0 ${v.ok ? 'text-emerald-500 fill-emerald-50' : 'text-gray-300'}`}
                      />
                      <span
                        className={`text-[11px] ${v.ok ? 'text-gray-600 font-medium' : 'text-gray-400'}`}
                      >
                        {v.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {badges.length > 0 && (
                <div className="px-4 py-4 border-t border-gray-50">
                  <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                    <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                    {t.badgesTitle || 'الأوسمة'}
                  </p>
                  <div className="flex gap-4 justify-start px-1">
                    {badges.map((b, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-2xl border border-amber-100">
                          {b.icon}
                        </div>
                        <span className="text-gray-500 text-[10px] font-medium mt-1.5 max-w-[55px] leading-tight">
                          {b.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {extProfiles.length > 0 && (
                <div className="px-4 py-4 border-t border-gray-50">
                  <p className="text-gray-700 text-xs font-bold text-right mb-3 flex items-center gap-1.5">
                    <span className="w-1 h-3 bg-[#1EAAAD] rounded-full"></span>
                    {t.externalProfilesTitle || 'الحسابات المتصلة'}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-start">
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
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-xs font-bold border border-gray-100 hover:shadow-sm transition-all hover:-translate-y-0.5"
                          style={{
                            backgroundColor: colors.bg,
                            color: colors.text,
                          }}
                        >
                          {ep.logoUrl ? (
                            <img
                              src={ep.logoUrl}
                              alt={ep.platform}
                              className="w-6 h-6 object-contain"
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
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#1EAAAD] pb-1.5 inline-block mb-4">
                {t.aboutMeTitle}
              </h2>
              <p className="text-gray-500 text-sm text-right leading-loose">
                {worker.bio || t.noBio}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-5">
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#1EAAAD] pb-1.5 inline-block mb-4">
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
              <h2 className="text-gray-700 font-bold text-right border-b-2 border-[#1EAAAD] pb-1.5 inline-block mb-4">
                {t.myAdsTitle}
              </h2>
              {workerAds.length === 0 ? (
                <p className="text-gray-400 text-sm text-right">
                  لا توجد إعلانات حالياً.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {workerAds.map((ad) => (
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
                          <div className="w-full h-full bg-linear-to-br from-purple-400 via-pink-400 to-red-400 flex items-center justify-center">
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
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <QRCodeModal />
    </div>
  );
}
