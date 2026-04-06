'use client';

import React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface CustomLabelProps {
  children: React.ReactNode;
  subtitle?: string; // إضافة حقل الـ subtitle كاختياري
  className?: string;
  required?: boolean;
}

const FormLabel = ({
  children,
  subtitle,
  className,
  required,
}: CustomLabelProps) => {
  return (
    <div className={cn('w-full mb-2 flex flex-col items-center', className)}>
      <Label className="text-[#37383B] md:text-2xl text-center font-bold text-sm px-1 block">
        {children}
        {required && <span className="text-red-500 mr-1">*</span>}
      </Label>

      {/* عرض الـ subtitle فقط إذا كان موجوداً */}
      {subtitle && (
        <p className="text-sm text-[#64748b] text-center mt-2 font-normal leading-relaxed max-w-[350px]">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default FormLabel;
