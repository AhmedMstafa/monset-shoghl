'use client';

import type { AvailabilityToggleProps } from '@/types/profile';

export function AvailabilityToggle({
  initialStatus = false,
  isAvailable,
  onToggle,
}: AvailabilityToggleProps) {
  const active = isAvailable ?? initialStatus;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`h-[18px] w-[34px] rounded-[3px] relative transition-colors ${
        active ? 'bg-green-500' : 'bg-red-400'
      }`}
    >
      <div
        className={`absolute top-[3px] h-3 w-3 bg-white rounded-[2px] transition-all ${
          active ? 'left-[19px]' : 'left-[3px]'
        }`}
      />
    </button>
  );
}
