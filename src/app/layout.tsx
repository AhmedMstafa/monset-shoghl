import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import ReduxProvider from '@/providers/redux-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ProgressBar } from '@/components/progress-bar';

const fontSans = Cairo({
  subsets: ['latin'],
  variable: '--font-sans',
  preload: true,
});

export const metadata: Metadata = {
  title: 'إعلانات وخدمات | منصة شغل',
  description:
    'إعلانات لخدمات المشتغلين والمستقلين كأفراد أو شركات في مختلف المجالات التقنيه والفنيه والصيانه والمقاولات والإستشارات.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${fontSans.variable} antialiased`}>
        <ReduxProvider>
          <Header />
          <ProgressBar isStatic height="h-[19px]" />
          {children}
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
