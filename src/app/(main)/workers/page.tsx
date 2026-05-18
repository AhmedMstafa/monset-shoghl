'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import dictionary from '@/dictionaries/ar.json';
import { getAllWorkersAction } from '@/lib/actions/worker';
import { getAllLookupsAction } from '@/lib/actions/lookup';
import Breadcrumb from '@/components/breadcrumb';

interface WorkerDetailItem {
  id: number;
  skillId: number | null;
  subSkillId: number | null;
  skill?: { id: number; name: string } | null;
}

interface WorkerType {
  userId: number;
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  nationality: string;
  country: string;
  city: string;
  jobTitle: string;
  bio: string;
  completedJobs: number;
  totalClients: number;
  ratingQuality: number;
  district: string | null;
  skills?: { id: number; name: string }[];
  workerProfileDetails?: WorkerDetailItem[];
  user?: {
    id: number;
    email: string;
    phone: string;
    image: string | null;
    isOnline: boolean;
    fullName: string | null;
    completionRate: number;
    createdAt: Date;
  };
}

interface LookupSkillItem {
  id: number;
  name: string;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-100 pb-5 mb-5 last:border-none last:pb-0 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-right font-semibold text-slate-800 hover:text-slate-900 focus:outline-none mb-3"
      >
        <span className="text-xs font-bold text-slate-900">{title}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${open ? '' : '-rotate-90'}`}
        />
      </button>
      {open && (
        <div className="space-y-3 transition-all duration-200">{children}</div>
      )}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" dir="ltr">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 w-2.5 rounded-[1px] transition-colors ${
            i < Math.round(value / 10) ? 'bg-teal-500' : 'bg-slate-100'
          }`}
        />
      ))}
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" dir="ltr">
      <span className="text-slate-400 text-[11px] font-bold mr-1">
        ({rating > 0 ? rating.toFixed(1) : '0.0'})
      </span>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'text-slate-200'
          }`}
        />
      ))}
    </div>
  );
}

function WorkerCard({ worker }: { worker: WorkerType }) {
  const name =
    worker.user?.fullName || `${worker.firstName} ${worker.lastName}`;
  const location = worker.district
    ? `${worker.city}، ${worker.district}`
    : worker.city;
  const completion = worker.user?.completionRate ?? 0;

  return (
    <Link href={`/workers/${worker.userId}`} className="block no-underline">
      <Card className="overflow-hidden border border-slate-100 bg-white hover:shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-slate-200/80 transition-all duration-200 rounded-xl text-right p-5">
        <CardContent className="p-0 flex flex-col sm:flex-row items-start gap-4">
          <div className="relative mx-auto sm:mx-0 flex-shrink-0">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner">
              {worker.user?.image ? (
                <img
                  src={worker.user.image}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-slate-400 text-xl font-bold">
                  {worker.firstName?.[0] || '👤'}
                </span>
              )}
            </div>
            {worker.user?.isOnline && (
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full ring-1 ring-emerald-500/10" />
            )}
          </div>

          <div className="flex-1 w-full min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-slate-800 text-[15px] hover:text-teal-600 transition-colors">
                    {name}
                  </h3>
                  <Badge
                    variant="secondary"
                    className="bg-slate-50 text-slate-500 hover:bg-slate-50 font-normal text-[10px] px-2 py-0 border-slate-100"
                  >
                    {worker.nationality}
                  </Badge>
                </div>
                <p className="text-teal-600 text-xs font-semibold mt-0.5">
                  {worker.jobTitle || dictionary.workers.defaultJobTitle}
                </p>
              </div>
              <Stars rating={worker.ratingQuality} />
            </div>

            {/* شريط نسبة اكتمال الحساب */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-slate-400 text-[11px] font-medium">
                {dictionary.workers.profileCompletion} {completion}%
              </span>
              <ProgressBar value={completion} />
            </div>

            <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2 max-w-2xl pl-2">
              {worker.bio || dictionary.workers.noBio}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-50 pt-3 gap-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {worker.country}، {location}
                </span>
              </div>

              <div className="flex items-center gap-4 text-slate-400 font-medium">
                <div>
                  {dictionary.workers.stats.clients}:{' '}
                  <span className="font-bold text-slate-700">
                    {worker.totalClients}
                  </span>
                </div>
                <div className="w-1 h-1 bg-slate-200 rounded-full" />
                <div>
                  {dictionary.workers.stats.completedJobs}:{' '}
                  <span className="font-bold text-slate-700">
                    {worker.completedJobs}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// ── المكون الرئيسي المطور بالكامل ──────────────────────────────────────────────────
export default function WorkersPage() {
  const t = dictionary.workers;
  const [workers, setWorkers] = useState<WorkerType[]>([]);
  const [skills, setSkills] = useState<LookupSkillItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [selectedSkillIds, setSelectedSkillIds] = useState<number[]>([]);
  const [citySearch, setCitySearch] = useState('');

  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    async function loadData() {
      try {
        const workersRes = await getAllWorkersAction();
        if (workersRes.success && workersRes.data) {
          setWorkers(workersRes.data);
        }

        const lookupsRes = await getAllLookupsAction();
        if (lookupsRes.success && lookupsRes.data) {
          setSkills(lookupsRes.data.skills || []);
        }
      } catch (error) {
        console.error('Error loading workers data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSkillToggle = (skillId: number, checked: boolean) => {
    setPage(1);
    if (checked) {
      setSelectedSkillIds([...selectedSkillIds, skillId]);
    } else {
      setSelectedSkillIds(selectedSkillIds.filter((id) => id !== skillId));
    }
  };

  // ── منطق فلترة البيانات البرمجي الفوري ──
  const filtered = workers.filter((w) => {
    const fullName = (
      w.user?.fullName || `${w.firstName} ${w.lastName}`
    ).toLowerCase();
    const searchLower = search.toLowerCase();
    const cityLower = citySearch.toLowerCase();

    const matchesSearch =
      fullName.includes(searchLower) ||
      (w.jobTitle && w.jobTitle.toLowerCase().includes(searchLower)) ||
      (w.bio && w.bio.toLowerCase().includes(searchLower));

    const matchesCity =
      !citySearch || (w.city && w.city.toLowerCase().includes(cityLower));

    const matchesSkills =
      selectedSkillIds.length === 0 ||
      w.skills?.some((sk) => selectedSkillIds.includes(sk.id)) ||
      w.workerProfileDetails?.some(
        (detail) => detail.skillId && selectedSkillIds.includes(detail.skillId),
      );

    return matchesSearch && matchesCity && matchesSkills;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen bg-[#fafafa] text-right font-sans" dir="rtl">
      <Breadcrumb />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* ── الفلاتر الجانبية بنظام Shadcn UI ── */}
          <div className="md:col-span-1 bg-white rounded-xl border border-slate-100 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-6 md:sticky md:top-6">
            {/* مربع البحث الرئيسي */}
            <div className="relative">
              <Input
                type="text"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full border-slate-200 focus-visible:ring-teal-500 rounded-lg pr-3 pl-9 text-xs text-slate-700 placeholder-slate-400/90 h-9"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* قائمة الأشغال والمجالات الديناميكية المدعومة بـ Checkbox من Shadcn */}
            <FilterSection title={t.filtersTitle}>
              {skills.length === 0 ? (
                <p className="text-xs text-slate-400/80 py-0.5">
                  {t.loadingSkills}
                </p>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-0.5 custom-scrollbar">
                  {skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center gap-2.5 cursor-pointer py-0.5 group"
                    >
                      <Checkbox
                        id={`skill-${skill.id}`}
                        checked={selectedSkillIds.includes(skill.id)}
                        onCheckedChange={(checked) =>
                          handleSkillToggle(skill.id, !!checked)
                        }
                        className="border-slate-300 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500 rounded-[4px] w-4 h-4 transition-colors"
                      />
                      <label
                        htmlFor={`skill-${skill.id}`}
                        className="text-slate-600 text-xs font-medium cursor-pointer group-hover:text-teal-600 transition-colors select-none"
                      >
                        {skill.name}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </FilterSection>

            {/* فلتر البحث بالمدينة */}
            <FilterSection title={t.locationTitle}>
              <div className="relative">
                <Input
                  type="text"
                  placeholder={t.searchCityPlaceholder}
                  value={citySearch}
                  onChange={(e) => {
                    setCitySearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full border-slate-200 focus-visible:ring-teal-500 rounded-lg pr-3 pl-8 text-xs text-slate-700 placeholder-slate-400/90 h-9"
                />
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              </div>
            </FilterSection>
          </div>

          {/* ── شبكة عرض كروت المشتغلين ── */}
          <div className="md:col-span-3 space-y-4">
            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-slate-100 p-5 animate-pulse h-36"
                  />
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <div className="bg-white rounded-xl p-16 text-center border border-slate-100 text-slate-400 text-xs font-medium shadow-sm">
                {t.noResults}
              </div>
            ) : (
              <>
                <div className="space-y-3.5">
                  {paginated.map((w) => (
                    <WorkerCard key={w.userId} worker={w} />
                  ))}
                </div>

                {/* نظام التنقل والـ Pagination */}
                {totalPages > 1 && (
                  <div
                    className="flex items-center justify-center gap-1.5 pt-8 font-medium"
                    dir="ltr"
                  >
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 bg-white hover:border-teal-500 hover:text-teal-500 disabled:opacity-35 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (p) => (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                            page === p
                              ? 'bg-teal-500 text-white shadow-sm shadow-teal-500/10'
                              : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-500'
                          }`}
                        >
                          {p}
                        </button>
                      ),
                    )}

                    <button
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={page === totalPages}
                      className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 bg-white hover:border-teal-500 hover:text-teal-500 disabled:opacity-35 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
