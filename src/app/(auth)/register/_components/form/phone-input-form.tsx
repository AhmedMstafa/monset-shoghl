import { useState } from 'react';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import arLocale from 'react-phone-number-input/locale/ar.json';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import 'react-phone-number-input/style.css';

interface PhoneInputFormProps {
  label: string;
  value?: string;
  onChange?: (value?: string) => void;
  errorText?: string;
  required?: boolean;
}

export default function PhoneInputForm({
  label,
  value: externalValue,
  onChange: externalOnChange,
  errorText,
  required,
}: PhoneInputFormProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>('');
  const [isTouched, setIsTouched] = useState(false);

  const currentValue =
    externalValue !== undefined ? externalValue : internalValue;

  const hasError =
    isTouched && currentValue && !isValidPhoneNumber(currentValue);

  const handleChange = (val?: string) => {
    setInternalValue(val);
    if (externalOnChange) externalOnChange(val);

    if (isTouched) setIsTouched(false);
  };

  return (
    <div
      className="space-y-3 flex flex-col items-start w-full text-right"
      dir="rtl"
    >
      <div className="flex flex-row-reverse items-center justify-between w-full px-1">
        <div className="min-h-4 grow flex items-center ms-1">
          {hasError && (
            <span className="text-destructive text-[10px] font-medium animate-in fade-in duration-300">
              {errorText || 'رقم الجوال غير صحيح'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Label className="text-[#37383B] font-bold text-xs">{label}</Label>
          {required && (
            <span className="text-red-500 text-sm leading-none">*</span>
          )}
        </div>
      </div>

      <div
        className={cn(
          'flex h-14 w-full rounded-2xl border transition-all px-4 items-center bg-[#f8fafc] border-[#D1DBE1]',
          'focus-within:ring-2 focus-within:ring-[#26aba4]/20 focus-within:border-[#26aba4]',
          hasError
            ? 'border-destructive ring-1 ring-destructive'
            : 'border-slate-100',
        )}
        dir="ltr"
      >
        <PhoneInput
          labels={arLocale}
          defaultCountry="EG"
          value={currentValue}
          onChange={handleChange}
          onBlur={() => {
            if (currentValue) {
              setIsTouched(true);
            }
          }}
          international
          className="flex-1 w-full [&_input]:bg-transparent [&_input]:border-none [&_input]:outline-none [&_input]:text-[#37383B] [&_input]:px-2 [&_input]:text-base"
        />
      </div>
    </div>
  );
}
