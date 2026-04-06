import React, { useState, ElementType } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils'; // هنستخدمها فقط لدمج الكلاسات الخارجية
import { Eye, EyeOff, LucideIcon } from 'lucide-react';

interface FormInputProps extends React.ComponentPropsWithRef<'input'> {
  label: string;
  error?: string;
  required?: boolean;
  multiline?: boolean;
  icon?: LucideIcon;
  rows?: number;
}

export default function FormInput({
  label,
  error,
  required,
  type,
  className,
  multiline,
  icon: Icon,
  ...props
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;
  const Tag: ElementType = multiline ? Textarea : Input;

  const baseClasses =
    'w-full rounded-2xl border border-[#D1DBE1] !bg-[#f8fafc] px-6 text-right transition-all outline-none';

  const effectClasses =
    'focus-visible:ring-2 focus-visible:ring-[#26aba4]/20 focus-visible:border-[#26aba4] placeholder:text-slate-400 placeholder:text-sm text-[#37383B] [&:-webkit-autofill]:shadow-[0_0_0_1000px_#f8fafc_inset] [&:-webkit-autofill]:text-fill-[#37383B]';

  const stateClasses = `${error ? 'border-destructive ring-1 ring-destructive' : ''} ${type === 'password' ? 'pl-12' : ''}`;

  const sizeClasses = multiline
    ? 'min-h-[140px] p-5 resize-none leading-relaxed rounded-3xl'
    : 'h-14';

  return (
    <div className="space-y-3 flex flex-col items-start w-full">
      <div className="flex flex-row-reverse items-center justify-between w-full px-1">
        <div className="min-h-4 grow flex items-center ms-1">
          {error && (
            <span className="text-destructive text-[10px] font-medium animate-in fade-in duration-300">
              {error}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <Label className="text-[#37383B] text-right cursor-pointer font-bold text-xs">
            {label}
          </Label>
          {required && (
            <span className="text-red-500 text-sm leading-none">*</span>
          )}
          {Icon && <Icon size={14} className="text-[#26aba4] ml-1" />}
        </div>
      </div>

      <div className="relative w-full">
        <Tag
          {...props}
          {...(!multiline && { type: inputType })}
          className={cn(
            `${baseClasses} ${effectClasses} ${stateClasses} ${sizeClasses}`,
            className,
          )}
        />

        {type === 'password' && !multiline && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#26aba4] transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}
