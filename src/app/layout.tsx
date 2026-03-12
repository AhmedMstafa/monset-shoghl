import type { Metadata } from 'next';
import { Cairo, Geist } from 'next/font/google';
import './globals.css';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['latin'],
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
    <html lang="ar" dir="rtl" className={cn("font-sans", geist.variable)}>
      <body className={cairo.className}>{children}</body>
    </html>
  );
}
