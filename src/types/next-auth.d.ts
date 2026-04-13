import NextAuth, { DefaultSession } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import { client } from '@/lib/prisma';
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      accountType: client.AccountType;
    } & DefaultSession['user'];
  }

  interface User {
    accountType: client.AccountType;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    accountType: client.AccountType;
    image?: string | null;
    name?: string | null;
  }
}
