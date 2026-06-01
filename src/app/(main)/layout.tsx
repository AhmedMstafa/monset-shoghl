import Footer from '@/components/footer';
import Header from '@/components/header';
import { ProgressBar } from '@/components/progress-bar';

import type { LayoutProps } from '@/types/app';

export default function MainLayout({ children }: Readonly<LayoutProps>) {
  return (
    <>
      <ProgressBar isStatic />
      <Header />
      {children}
      <ProgressBar isStatic height="h-[19px]" />
      <Footer />
    </>
  );
}
