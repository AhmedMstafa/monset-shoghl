import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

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
    <html lang="ar">
      <body className={`${fontSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
