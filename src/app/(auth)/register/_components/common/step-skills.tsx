'use client';

import type { StepNavProps } from '@/types/register';
import { useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateSkills,
  updateSubSkills,
} from '@/redux/features/auth-registration-slice';
import { RootState } from '@/redux/store';
import { Input } from '@/components/ui/input';
import { Search, X, ChevronDown, Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { auth as authDict } from '@/dictionaries/ar.json';
import FormBTN from '../form/form-btn';
import { getAllLookupsAction } from '@/lib/actions/lookup';
import { logger } from '@/lib/logger';

const { workerSkills: dict, common } = authDict.register;

interface SubSkill {
  id: number;
  name: string;
  skillId?: number;
}

interface SkillCategory {
  id: number;
  name: string;
  subSkills: SubSkill[];
}

export default function StepSkills({ onNext, onPrev }: StepNavProps) {
  const dispatch = useDispatch();

  const savedSkillIds = useSelector(
    (state: RootState) => state.authRegistration.skills || [],
  );
  const savedSubSkillIds = useSelector(
    (state: RootState) => state.authRegistration.subSkills || [],
  );

  const [allSkills, setAllSkills] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCat, setExpandedCat] = useState<number | null>(null);

  useEffect(() => {
    async function fetchLookups() {
      try {
        const res = await getAllLookupsAction();
        if (res.success && res.data?.skills) {
          setAllSkills(res.data.skills);
          if (res.data.skills.length > 0) setExpandedCat(res.data.skills[0].id);
        }
      } catch (error) {
        logger.error('Lookup fetch failed:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchLookups();
  }, []);

  const filteredSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return allSkills;
    return allSkills
      .map((cat) => ({
        ...cat,
        subSkills: cat.subSkills.filter((sub) =>
          sub.name.toLowerCase().includes(query),
        ),
      }))
      .filter(
        (cat) =>
          cat.subSkills.length > 0 || cat.name.toLowerCase().includes(query),
      );
  }, [searchQuery, allSkills]);

  const selectedSubSkillsObjects = useMemo(() => {
    return allSkills
      .flatMap((cat) => cat.subSkills)
      .filter((sub) => savedSubSkillIds.includes(sub.id));
  }, [savedSubSkillIds, allSkills]);

  const toggleSubSkill = (id: number) => {
    const newIds = savedSubSkillIds.includes(id)
      ? savedSubSkillIds.filter((sid) => sid !== id)
      : [...savedSubSkillIds, id];
    dispatch(updateSubSkills(newIds));
  };

  const toggleCategory = (cat: SkillCategory) => {
    const isCatSelected = savedSkillIds.includes(cat.id);
    const subIds = cat.subSkills.map((s) => s.id);

    let newCatIds: number[];
    let newSubIds: number[];

    if (isCatSelected) {
      newCatIds = savedSkillIds.filter((id) => id !== cat.id);
      newSubIds = savedSubSkillIds.filter((id) => !subIds.includes(id));
    } else {
      newCatIds = [...savedSkillIds, cat.id];
      newSubIds = Array.from(new Set([...savedSubSkillIds, ...subIds]));
    }

    dispatch(updateSkills(newCatIds));
    dispatch(updateSubSkills(newSubIds));
  };

  if (loading)
    return (
      <div className="flex h-[500px] items-center justify-center">
        <Loader2 className="animate-spin text-[#26aba4]" size={40} />
      </div>
    );

  return (
    <div className="w-full container">
      <div className="flex flex-col items-start gap-4 mb-4">
        <h2 className="text-[#003d52] text-2xl font-bold">{dict.title}</h2>
        <div className="flex flex-row-reverse items-center gap-4 w-full max-w-4xl">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-slate-300 text-xs">أو</span>
            <span className="text-[#003d52] font-bold text-sm">
              {dict.chooseSkill}
            </span>
          </div>
          <div className="relative flex-1">
            <Input
              className="h-12 border-slate-200 bg-white rounded-xl text-right pr-4 pl-10 focus:ring-0 focus:border-[#26aba4]"
              placeholder={dict.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300"
              size={18}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 order-2 space-y-6">
          <div className="flex flex-col items-start gap-1 border-b border-slate-100 pb-4">
            <h3 className="text-[#003d52] font-bold text-lg">
              {savedSubSkillIds.length} {dict.selectedCount}
            </h3>
            <p className="text-slate-400 text-sm">{dict.instruction}</p>
          </div>

          <div className="flex flex-wrap gap-3 min-h-[300px] content-start">
            {selectedSubSkillsObjects.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-full bg-white text-sm text-slate-600 hover:border-[#26aba4] transition-all group"
              >
                <X
                  size={14}
                  className="cursor-pointer text-slate-300 group-hover:text-red-500"
                  onClick={() => toggleSubSkill(skill.id)}
                />
                <span className="font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 order-1 bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/30 font-bold text-[#003d52] text-right">
            {dict.categoryTitle}
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {filteredSkills.map((cat) => (
              <div key={cat.id} className="border-b border-slate-50">
                <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 transition-colors">
                  <div
                    className="flex items-center gap-3 flex-1"
                    onClick={() =>
                      setExpandedCat(expandedCat === cat.id ? null : cat.id)
                    }
                  >
                    <ChevronDown
                      size={18}
                      className={cn(
                        'text-slate-400 transition-transform',
                        expandedCat === cat.id && 'rotate-180',
                      )}
                    />
                    <span
                      className={cn(
                        'font-bold text-sm',
                        expandedCat === cat.id
                          ? 'text-[#26aba4]'
                          : 'text-[#003d52]',
                      )}
                    >
                      {cat.name}
                    </span>
                  </div>

                  <div
                    onClick={() => toggleCategory(cat)}
                    className={cn(
                      'w-5 h-5 rounded border flex items-center justify-center transition-all',
                      savedSkillIds.includes(cat.id)
                        ? 'bg-[#26aba4] border-[#26aba4]'
                        : 'border-slate-300',
                    )}
                  >
                    {savedSkillIds.includes(cat.id) && (
                      <Check size={12} className="text-white" strokeWidth={3} />
                    )}
                  </div>
                </div>

                {expandedCat === cat.id && (
                  <div className="bg-slate-50/50 px-4 py-2 space-y-1">
                    {cat.subSkills.map((sub) => (
                      <div
                        key={sub.id}
                        onClick={() => toggleSubSkill(sub.id)}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-white cursor-pointer group"
                      >
                        <span
                          className={cn(
                            'text-sm transition-colors',
                            savedSubSkillIds.includes(sub.id)
                              ? 'text-[#26aba4] font-bold'
                              : 'text-slate-500 group-hover:text-[#26aba4]',
                          )}
                        >
                          {sub.name}
                        </span>
                        <div
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center transition-all',
                            savedSubSkillIds.includes(sub.id)
                              ? 'bg-[#26aba4] border-[#26aba4]'
                              : 'border-slate-300 group-hover:border-[#26aba4]',
                          )}
                        >
                          {savedSubSkillIds.includes(sub.id) && (
                            <Check
                              size={10}
                              className="text-white"
                              strokeWidth={3}
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-4">
        <FormBTN
          text={common.back}
          type="button"
          variant="ghost"
          onClick={onPrev}
        />
        <FormBTN
          text={common.next}
          onClick={onNext}
          disabled={savedSubSkillIds.length === 0 && savedSkillIds.length === 0}
          variant="primary"
          type="button"
        />
      </div>
    </div>
  );
}
