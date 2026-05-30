import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { loginUser } from '@/lib/services/auth.login.service';
import { logger } from './logger';
import { AccountType } from '@/types/user';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        try {
          const result = await loginUser({
            email: credentials?.email as string,
            phone: credentials?.phone as string,
            password: credentials?.password as string,
          });

          if (result && result.user) {
            logger.log('User authenticated:', result.user);
            return {
              id: result.user.id.toString(),
              email: result.user.email,
              accountType: result.user.accountType as AccountType,
              image: result.user.image,
              name: result.user.fullName || result.user.email.split('@')[0],
            };
          }
          return null;
        } catch {
          return null;
        }
      },
    }),
  ],
});
