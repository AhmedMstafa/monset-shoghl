import Footer from '@/components/footer';
import Header from '@/components/header';
import { ProgressBar } from '@/components/progress-bar';

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
