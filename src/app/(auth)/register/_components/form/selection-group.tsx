'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Option<T> {
  id: T;
  label: string;
  icon: string;
}

interface SelectionGroupProps<T> {
  title: string;
  description: string;
  value: T | null;
  onChange: (val: T) => void;
  options: Option<T>[];
}

export default function SelectionGroup<T extends string>({
  title,
  description,
  value,
  onChange,
  options,
}: SelectionGroupProps<T>) {
  return (
    <div
      key={value}
      className="w-full flex flex-col items-center animate-in fade-in duration-700 px-2"
    >
      {/* العناوين - تصغير الـ font والـ margin */}
      <div className="text-center mb-4 md:mb-8">
        <h2 className="text-lg md:text-2xl font-bold text-[#1e293b] mb-1 md:mb-2">
          {title}
        </h2>
        <p className="text-[#64748b] text-[11px] md:text-sm leading-relaxed max-w-[280px] md:max-w-[350px] mx-auto">
          {description}
        </p>
      </div>

      {/* Grid: تقليل المسافات لضمان عدم نزول الكلام سطر جديد */}
      <div className="grid grid-cols-2 gap-2 md:gap-6 w-full max-w-[480px]">
        {options.map((option) => (
          <div
            key={option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              'group cursor-pointer border-[1.5px] rounded-[20px] md:rounded-[30px] p-3 md:p-8 flex flex-col items-center justify-center transition-all duration-300 bg-white aspect-square md:aspect-auto md:min-h-[180px]',
              value === option.id
                ? 'border-[#26aba4] bg-[#f0f9f9] shadow-lg shadow-[#26aba4]/10 scale-[1.03]'
                : 'border-gray-100 hover:border-[#26aba4]/20',
            )}
          >
            {/* تصغير حجم الصورة */}
            <div className="mb-2 md:mb-4 relative w-10 h-10 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={option.icon}
                alt={option.label}
                fill
                className="object-contain"
              />
            </div>

            {/* تصغير الخط ومنع التفاف النص (No Wrap) */}
            <span
              className={cn(
                'font-bold text-[13px] md:text-base transition-colors text-center whitespace-nowrap',
                value === option.id ? 'text-[#26aba4]' : 'text-[#1e293b]',
              )}
            >
              {option.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
