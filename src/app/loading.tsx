import { Loader2 } from 'lucide-react';
import { commonPages } from '@/dictionaries/ar.json';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <Loader2 className="w-12 h-12 text-[#0b3154] animate-spin" />
      <p className="text-[#0b3154] font-bold animate-pulse">
        {commonPages.loading.text}
      </p>
    </div>
  );
}
