import type { LayoutProps } from '@/types/app';

export default function AuthLayout({ children }: LayoutProps) {
  return (
    <main className="bg-secondary min-h-screen flex items-center justify-center">
      {children}
    </main>
  );
}
