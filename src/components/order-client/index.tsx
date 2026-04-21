'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ChevronDown,
  MessageSquare,
  Clock,
  Wallet,
  User,
  Filter,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
// تأكد من صحة مسار ملف الـ JSON في مشروعك
import dictionary from '@/dictionaries/ar.json';

type SubSkill = { id: number; name: string };
type Skill = { id: number; name: string; subSkills: SubSkill[] };

type Order = {
  id: number;
  title: string;
  description: string;
  budget: number | null;
  expectedDuration: string | null;
  status: string;
  createdAt: string;
  customerId: number;
  customer: { firstName: string; lastName: string; image: string | null };
  requiredSkills: {
    skill: { id: number; name: string };
    subSkill: { id: number; name: string } | null;
  }[];
  _count?: { proposals: number };
};

type Props = {
  orders: Order[];
  availableSkills: Skill[];
  currentUserId: string | null;
  accountType: 'CUSTOMER' | 'WORKER' | null;
};

// دالة الوقت محتفظة بالمنطق الخاص بها، ويمكنك لاحقاً نقل نصوصها للـ JSON أيضاً
function timeAgo(dateStr: string) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'الآن';
  if (diffMins < 60) return `قبل ${diffMins} دقيقة`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `قبل ${diffHours} ساعة`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `قبل ${diffDays} يوم`;
  return `قبل ${Math.floor(diffDays / 30)} شهر`;
}

const ITEMS_PER_PAGE = 7;

export default function OrdersClient({
  orders,
  availableSkills,
  currentUserId,
  accountType,
}: Props) {
  const router = useRouter();

  // اختصار للوصول للنصوص
  const t = dictionary;

  const [search, setSearch] = useState('');
  const [expandedCat, setExpandedCat] = useState<number | null>(
    availableSkills[0]?.id ?? null,
  );
  const [selectedSkillIds, setSelectedSkillIds] = useState<number[]>([]);
  const [selectedSubSkillIds, setSelectedSubSkillIds] = useState<number[]>([]);
  const [maxBudget, setMaxBudget] = useState(10000);
  const [page, setPage] = useState(1);

  function toggleSubSkill(id: number) {
    setSelectedSubSkillIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
    setPage(1);
  }

  function toggleCategory(cat: Skill) {
    const isCatSelected = selectedSkillIds.includes(cat.id);
    const subIds = cat.subSkills.map((s) => s.id);

    if (isCatSelected) {
      setSelectedSkillIds((prev) => prev.filter((id) => id !== cat.id));
      setSelectedSubSkillIds((prev) =>
        prev.filter((id) => !subIds.includes(id)),
      );
    } else {
      setSelectedSkillIds((prev) => [...prev, cat.id]);
      setSelectedSubSkillIds((prev) =>
        Array.from(new Set([...prev, ...subIds])),
      );
    }
    setPage(1);
  }

  function handleOrderClick(order: Order) {
    const isOwner = currentUserId === order.customerId.toString();
    if (accountType === 'CUSTOMER' && isOwner) {
      router.push(`/customer-dashboard/orders/${order.id}`);
    } else if (accountType === 'WORKER') {
      router.push(`/worker-dashboard/orders/${order.id}`);
    } else {
      router.push(`/orders/${order.id}`);
    }
  }

  function resetFilters() {
    setSearch('');
    setSelectedSkillIds([]);
    setSelectedSubSkillIds([]);
    setMaxBudget(10000);
    setPage(1);
  }

  const filtered = useMemo(() => {
    return orders.filter((order) => {
      const matchSearch =
        !search ||
        order.title.toLowerCase().includes(search.toLowerCase()) ||
        order.description.toLowerCase().includes(search.toLowerCase());
      const matchSkill =
        selectedSkillIds.length === 0 ||
        order.requiredSkills.some((s) => selectedSkillIds.includes(s.skill.id));
      const matchSubSkill =
        selectedSubSkillIds.length === 0 ||
        order.requiredSkills.some(
          (s) => s.subSkill && selectedSubSkillIds.includes(s.subSkill.id),
        );
      return (
        matchSearch &&
        matchSkill &&
        matchSubSkill &&
        (order.budget ?? 0) <= maxBudget
      );
    });
  }, [orders, search, selectedSkillIds, selectedSubSkillIds, maxBudget]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-right" dir="rtl">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-100 py-3 mb-6">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-[12px] text-slate-400">
          <span className="hover:text-[#1DB9C3] cursor-pointer transition-colors">
            {t.header.requests}
          </span>
          <ChevronLeft size={14} className="text-slate-300" />
          <span className="text-slate-600 font-medium">
            {t.ordersList.pageTitle}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 mb-4 text-[15px]">
              {t.header.searchHere}
            </h3>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={t.ordersList.searchPlaceholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#FDFDFD] border border-slate-200 rounded-lg pr-10 pl-4 py-2.5 text-xs outline-none focus:border-[#1DB9C3] transition-all"
              />
            </div>
          </div>

          {/* Categories & Skills */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-50 bg-[#FDFDFD] flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-[15px]">
                {t.ordersList.filterTitle}
              </h3>
              <Filter size={16} className="text-slate-400" />
            </div>

            <div className="p-3 max-h-[450px] overflow-y-auto custom-scrollbar">
              {availableSkills.map((cat) => (
                <div key={cat.id} className="mb-1">
                  <div
                    className={cn(
                      'flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-all hover:bg-slate-50',
                      expandedCat === cat.id && 'bg-slate-50',
                    )}
                    onClick={() =>
                      setExpandedCat(expandedCat === cat.id ? null : cat.id)
                    }
                  >
                    <div className="flex items-center gap-2.5">
                      <ChevronDown
                        size={16}
                        className={cn(
                          'text-slate-400 transition-transform',
                          expandedCat === cat.id && 'rotate-180',
                        )}
                      />
                      <span
                        className={cn(
                          'text-[13px] font-bold',
                          expandedCat === cat.id
                            ? 'text-[#1DB9C3]'
                            : 'text-slate-700',
                        )}
                      >
                        {cat.name}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedSkillIds.includes(cat.id)}
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleCategory(cat);
                      }}
                      className="w-4 h-4 rounded border-slate-300 text-[#1DB9C3] accent-[#1DB9C3] cursor-pointer"
                    />
                  </div>

                  {expandedCat === cat.id && (
                    <div className="pr-10 pl-2 py-2 space-y-3 border-r-2 border-slate-100 mr-4 mt-1">
                      {cat.subSkills.map((sub) => (
                        <label
                          key={sub.id}
                          className="flex items-center justify-between group cursor-pointer"
                        >
                          <span className="text-[12px] text-slate-500 group-hover:text-[#1DB9C3] transition-colors">
                            {sub.name}
                          </span>
                          <input
                            type="checkbox"
                            checked={selectedSubSkillIds.includes(sub.id)}
                            onChange={() => toggleSubSkill(sub.id)}
                            className="w-3.5 h-3.5 rounded border-slate-200 text-[#1DB9C3] accent-[#1DB9C3]"
                          />
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-800 mb-5 text-[15px]">
              {t.ordersList.priceFilter}
            </h3>
            <input
              type="range"
              min={5}
              max={10000}
              step={100}
              value={maxBudget}
              onChange={(e) => {
                setMaxBudget(+e.target.value);
                setPage(1);
              }}
              className="w-full accent-[#1DB9C3] h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between mt-3 text-[11px] font-bold">
              <span className="text-[#1DB9C3]">
                {t.ordersList.from} 5 {t.ordersList.currency}
              </span>
              <span className="text-slate-400 bg-slate-50 px-2 py-1 rounded">
                {t.ordersList.to} {maxBudget.toLocaleString('ar-SA')}{' '}
                {t.ordersList.currency}
              </span>
            </div>
          </div>

          {/* Reset Filters */}
          {(search ||
            selectedSkillIds.length > 0 ||
            selectedSubSkillIds.length > 0 ||
            maxBudget < 10000) && (
            <button
              onClick={resetFilters}
              className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-400 text-xs font-bold hover:bg-white hover:text-red-500 hover:border-red-100 transition-all"
            >
              {t.ordersList.resetFilters}
            </button>
          )}
        </aside>

        {/* Main List Area */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6 px-1">
            <h2 className="text-lg font-bold text-slate-800">
              {t.ordersList.pageTitle}{' '}
              <span className="text-slate-400 font-normal text-sm">
                ({filtered.length})
              </span>
            </h2>
            <div className="text-[11px] text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
              {t.ordersList.sortLatest}
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-100 py-20 text-center shadow-sm">
              <p className="text-slate-400 font-medium text-sm italic">
                {t.ordersList.noProjects}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginated.map((order) => {
                const isOwner = currentUserId === order.customerId.toString();
                return (
                  <div
                    key={order.id}
                    onClick={() => handleOrderClick(order)}
                    className="bg-white rounded-xl border border-slate-100 p-6 cursor-pointer hover:border-[#1DB9C3]/40 hover:shadow-md transition-all group relative overflow-hidden"
                  >
                    {isOwner && (
                      <div className="absolute top-0 left-0 bg-[#1DB9C3] text-white text-[10px] px-3 py-1 rounded-br-lg font-bold">
                        {t.ordersList.myOrder}
                      </div>
                    )}

                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-[#1DB9C3]/5 text-[#1DB9C3] text-[10px] font-bold px-2 py-0.5 rounded">
                            {t.ordersList.openProject}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-800 text-[17px] group-hover:text-[#1DB9C3] transition-colors leading-snug">
                          {order.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#1DB9C3] bg-[#1DB9C3]/5 px-3 py-1.5 rounded-lg shrink-0 border border-[#1DB9C3]/10">
                        <MessageSquare size={14} />
                        <span className="text-xs font-bold">
                          {order._count?.proposals ?? 0} {t.ordersList.offers}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-500 text-[13px] line-clamp-2 mb-5 leading-relaxed">
                      {order.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {order.requiredSkills.slice(0, 4).map((s, idx) => (
                        <span
                          key={idx}
                          className="bg-[#F8FAFB] text-slate-500 px-3 py-1 rounded text-[11px] border border-slate-50"
                        >
                          {s.subSkill?.name ?? s.skill.name}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-50">
                          <User size={16} />
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {order.customer?.firstName} {order.customer?.lastName}
                        </span>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1.5 text-slate-600 font-bold bg-slate-50 px-2 py-1 rounded">
                          <Wallet size={15} className="text-slate-300" />
                          <span className="text-xs">
                            {order.budget?.toLocaleString('ar-SA') ?? 0}{' '}
                            {t.ordersList.currency}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock size={15} className="text-slate-300" />
                          <span className="text-[11px]">
                            {t.ordersList.postedSince}{' '}
                            {timeAgo(order.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12 gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    'w-10 h-10 rounded-lg text-sm font-bold transition-all',
                    page === i + 1
                      ? 'bg-[#1DB9C3] text-white shadow-lg shadow-[#1DB9C3]/20'
                      : 'bg-white text-slate-400 border border-slate-100 hover:border-[#1DB9C3] hover:text-[#1DB9C3]',
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
