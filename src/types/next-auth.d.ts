import type { DefaultSession } from 'next-auth';
import type { JWT } from 'next-auth/jwt';
import type { AccountType } from '@/types/user';
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      accountType: AccountType;
    } & DefaultSession['user'];
  }

  interface User {
    accountType: AccountType;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    accountType: AccountType;
    image?: string | null;
    name?: string | null;
  }
}
