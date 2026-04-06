'use client';

import React from 'react';
import { OTPInput, SlotProps, REGEXP_ONLY_DIGITS } from 'input-otp'; // استيراد ريجيكس الأرقام
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

interface OTPFormInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  isError?: boolean;
  disabled?: boolean;
  maxLength?: number;
}

export default function OTPFormInput({
  label,
  value,
  onChange,
  isError = false,
  disabled = false,
  maxLength = 6,
}: OTPFormInputProps) {
  return (
    <div className="flex flex-col items-center w-full gap-5">
      {label && (
        <Label className="text-xl md:text-2xl font-bold text-[#37383B] mb-2">
          {label}
        </Label>
      )}

      <div dir="ltr" className="flex justify-center w-full">
        <OTPInput
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          disabled={disabled}
          pattern={REGEXP_ONLY_DIGITS} // منع أي مدخلات غير الأرقام
          containerClassName="group flex items-center justify-center gap-2"
          render={({ slots }) => (
            <div className="flex gap-2 md:gap-3 justify-center">
              {slots.map((slot, idx) => (
                <Slot key={idx} {...slot} isError={isError} />
              ))}
            </div>
          )}
        />
      </div>
    </div>
  );
}

function Slot(props: SlotProps & { isError?: boolean }) {
  return (
    <div
      className={cn(
        'relative w-11 h-14 md:w-14 md:h-20 flex items-center justify-center text-2xl md:text-3xl font-bold border rounded-xl transition-all duration-300',
        'border-[#E1E7EA] bg-slate-50 text-[#37383B]',

        props.isActive && 'border-[#26aba4] ring-1 ring-[#26aba4]/20',

        props.isError && 'border-destructive bg-red-50 text-destructive',
        'disabled:opacity-50 disabled:cursor-not-allowed',
      )}
    >
      {props.char !== null ? (
        <div className="animate-in fade-in-0 duration-150">{props.char}</div>
      ) : (
        <div
          className={cn(
            'w-4 h-0.5 rounded-full transition-colors',
            props.isError ? 'bg-red-200' : 'bg-slate-200',
          )}
        />
      )}
    </div>
  );
}
