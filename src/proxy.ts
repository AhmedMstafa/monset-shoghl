import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth.config';
import { NextRequest } from 'next/server';

const { auth } = NextAuth(authConfig);

export const proxy = auth((req: NextRequest) => {
  const { nextUrl } = req;
  const isLoggedIn = !!(req as any).auth;

  // مثال: حماية مسارات الـ dashboard
  if (nextUrl.pathname.startsWith('/dashboard') && !isLoggedIn) {
    return Response.redirect(new URL('/login', nextUrl));
  }

  return null;
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
