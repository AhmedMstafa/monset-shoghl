'use client';

import { useMemo, memo } from 'react';
import { Country, City } from 'country-state-city';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import FormInput from './form-input';

interface LocationFieldsProps {
  countryCode: string;
  cityName: string;
  district: string;
  area?: string;
  nationalityCode?: string;
  showNationality?: boolean;
  showArea?: boolean;
  showDistrict?: boolean;
  onCountryChange: (code: string, name: string) => void;
  onCityChange: (name: string) => void;
  onDistrictChange: (value: string) => void;
  onAreaChange?: (value: string) => void;
  onNationalityChange?: (code: string) => void;
  errors?: any;
}

const arabicNames = new Intl.DisplayNames(['ar'], { type: 'region' });

const ALL_COUNTRIES = Country.getAllCountries().map((c) => ({
  ...c,
  arabicName: arabicNames.of(c.isoCode) || c.name,
}));

const LocationFields = ({
  countryCode,
  cityName,
  district,
  area,
  nationalityCode,
  showNationality = false,
  showArea = false,
  showDistrict = true,
  onCountryChange,
  onCityChange,
  onDistrictChange,
  onAreaChange,
  onNationalityChange,
  errors,
}: LocationFieldsProps) => {
  const cities = useMemo(() => {
    if (!countryCode) return [];
    return City.getCitiesOfCountry(countryCode)?.slice(0, 150) || [];
  }, [countryCode]);

  const selectedCityValue = useMemo(() => {
    if (!cityName) return undefined;

    const index = cities.findIndex((c) => c.name === cityName);
    if (index === -1) return undefined;

    return `${cityName}---${index}`;
  }, [cityName, cities]);

  const triggerStyles =
    'w-full rounded-2xl border border-[#D1DBE1] !bg-[#f8fafc] h-14 px-6 transition-all focus:ring-2 focus:ring-[#26aba4]/20 text-right';

  return (
    <div className="flex flex-col space-y-5 w-full" dir="rtl">
      {showNationality && (
        <div className="space-y-2 flex flex-col items-start w-full">
          <Label className="text-[#37383B] font-bold text-xs px-1">
            الجنسية
          </Label>
          <Select
            value={nationalityCode || ''}
            onValueChange={onNationalityChange}
          >
            <SelectTrigger className={triggerStyles}>
              <SelectValue placeholder="اختيار الجنسية" />
            </SelectTrigger>
            <SelectContent className="bg-white max-h-[300px] rounded-2xl shadow-xl">
              {ALL_COUNTRIES.map((c) => (
                <SelectItem key={c.isoCode} value={c.isoCode}>
                  {c.flag} {c.arabicName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="space-y-2 flex flex-col items-start w-full">
        <Label className="text-[#37383B] font-bold text-xs px-1">
          دولة الإقامة *
        </Label>
        <Select
          value={countryCode || ''}
          onValueChange={(val) => {
            const name =
              ALL_COUNTRIES.find((c) => c.isoCode === val)?.arabicName || '';
            onCountryChange(val, name);
          }}
        >
          <SelectTrigger
            className={cn(
              triggerStyles,
              errors?.country && 'border-destructive',
            )}
          >
            <SelectValue placeholder="اختيار البلد" />
          </SelectTrigger>
          <SelectContent className="bg-white max-h-[300px] rounded-2xl shadow-xl">
            {ALL_COUNTRIES.map((c) => (
              <SelectItem key={c.isoCode} value={c.isoCode}>
                {c.flag} {c.arabicName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 flex flex-col items-start w-full">
        <Label className="text-[#37383B] font-bold text-xs px-1">
          مدينة الإقامة *
        </Label>

        <Select
          disabled={!countryCode || cities.length === 0}
          value={selectedCityValue}
          onValueChange={(val) => {
            const nameOnly = val.split('---')[0];
            onCityChange(nameOnly);
          }}
        >
          <SelectTrigger
            className={cn(triggerStyles, errors?.city && 'border-destructive')}
          >
            <SelectValue
              placeholder={countryCode ? 'اختيار المدينة' : 'اختر الدولة أولاً'}
            />
          </SelectTrigger>

          <SelectContent className="bg-white max-h-[300px] rounded-2xl shadow-xl">
            {cities.map((city, idx) => {
              const value = `${city.name}---${idx}`;
              return (
                <SelectItem key={value} value={value}>
                  {city.name}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {showDistrict && (
        <FormInput
          label="الحي"
          required
          placeholder="اكتب اسم الحي"
          defaultValue={district}
          onBlur={(e) => onDistrictChange(e.target.value)}
          disabled={!cityName}
        />
      )}
    </div>
  );
};

export default memo(LocationFields);
