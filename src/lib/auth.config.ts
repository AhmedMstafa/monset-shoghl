import type { NextAuthConfig, User } from 'next-auth';
import type { AccountType } from '@/types/user';

export const authConfig = {
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },
  pages: {
    signIn: '/',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as User;
        token.id = u.id as string;
        token.accountType = u.accountType;
        token.picture = u.image as string;
        token.name = u.name as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        const u = session.user as User;
        u.id = token.id as string;
        u.accountType = token.accountType as AccountType;
        u.image = token.picture as string;
        u.name = token.name as string;
      }
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
