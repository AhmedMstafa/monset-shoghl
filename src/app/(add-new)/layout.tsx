import Footer from '@/components/footer';
import { ProgressBar } from '@/components/progress-bar';

import type { LayoutProps } from '@/types/app';

export default function AddNewLayout({ children }: Readonly<LayoutProps>) {
  return (
    <>
      {children}
      <ProgressBar isStatic height="h-[19px]" />
      <Footer />
    </>
  );
}
