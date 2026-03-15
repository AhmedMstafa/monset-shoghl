'use client';

import { ProgressBar } from '@/components/progress-bar';
import { usePathname } from 'next/navigation';

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const getPercentage = () => {
    if (pathname.includes('step-2')) return 50;
    if (pathname.includes('step-3')) return 75;
    if (pathname.includes('success')) return 100;
    return 25;
  };

  return (
    <section>
      <ProgressBar percentage={getPercentage()} />
      {children}
    </section>
  );
}
