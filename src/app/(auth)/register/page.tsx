'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { StepRenderer } from './_components/step-renderer';
import dict from '@/dictionaries/ar.json';
import { ProgressBar } from '@/components/progress-bar';
import { getRegistrationPercentage } from '@/lib/registration-helpers';
const { common } = dict.auth.register;

function RegisterContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentStep = searchParams.get('step') || 'phone';

  const goToStep = (stepName: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('step', stepName);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const containerMaxWidth =
    currentStep === 'skills' ? 'max-w-[1100px]' : 'max-w-[480px]';

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-[#f8fafc] p-4">
      <div className="fixed top-0 left-0 z-50 w-full">
        <ProgressBar percentage={getRegistrationPercentage(currentStep)} />
      </div>
      <div
        className={`w-full ${containerMaxWidth} transition-all duration-500 ease-in-out`}
      >
        <StepRenderer currentStep={currentStep} goToStep={goToStep} />
      </div>
    </section>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen font-bold text-[#26aba4] animate-pulse">
          {common.loading}
        </div>
      }
    >
      <RegisterContent />
    </Suspense>
  );
}
