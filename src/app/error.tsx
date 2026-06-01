'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { commonPages } from '@/dictionaries/ar.json';
import { logger } from '@/lib/logger';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-card rounded-xl shadow-sm border m-4">
      <h2 className="text-2xl font-bold text-destructive mb-4">
        {commonPages.error.heading}
      </h2>
      <p className="text-muted-foreground mb-6">
        {commonPages.error.description}
      </p>
      <Button
        onClick={() => reset()}
        className="bg-[#0b3154] hover:bg-[#0b3154]/90"
      >
        {commonPages.error.button}
      </Button>
    </div>
  );
}
