'use client';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface GenderSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

const GenderSelector = ({
  value,
  onChange,
  label = 'النوع',
}: GenderSelectorProps) => {
  return (
    <div className="w-full space-y-4">
      <Label className="block w-full text-right font-bold text-xs text-[#37383B] px-1">
        {label}
      </Label>

      <RadioGroup
        value={value}
        onValueChange={onChange}
        className="flex flex-row items-center justify-end gap-10"
      >
        {/* خيار ذكر */}
        <div className="flex items-center gap-2 cursor-pointer">
          <RadioGroupItem
            value="male"
            id="male"
            className="w-5 h-5 border-2 border-[#D1DBE1] bg-transparent text-[#26aba4] shadow-none focus:ring-0 data-[state=checked]:border-[#26aba4]"
          />
          <Label
            htmlFor="male"
            className="cursor-pointer text-sm font-bold text-[#37383B]"
          >
            ذكر
          </Label>
        </div>

        {/* خيار أنثى */}
        <div className="flex items-center gap-2 cursor-pointer">
          <RadioGroupItem
            value="female"
            id="female"
            className="w-5 h-5 border-2 border-[#D1DBE1] bg-transparent text-[#26aba4] shadow-none focus:ring-0 data-[state=checked]:border-[#26aba4]"
          />
          <Label
            htmlFor="female"
            className="cursor-pointer text-sm font-bold text-[#37383B]"
          >
            أنثى
          </Label>
        </div>
      </RadioGroup>
    </div>
  );
};

export default GenderSelector;
