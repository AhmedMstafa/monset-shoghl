import Footer from '@/components/footer';
import { ProgressBar } from '@/components/progress-bar';

export default function AddNewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <ProgressBar isStatic height="h-[19px]" />
      <Footer />
    </>
  );
}
