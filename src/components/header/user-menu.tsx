import { auth, signOut } from '@/lib/auth';
import { AccountType, Routs } from '@/constants/enums';
import Link from '@/components/link';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, User, LogOut } from 'lucide-react';
import { header } from '@/dictionaries/ar.json';
import Logout from './logout';

interface UserMenuProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export default async function UserMenu({ user }: UserMenuProps) {
  const session = await auth();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer shrink-0">
          <Image
            src={user?.image || '/images/user.svg'}
            alt="User profile"
            fill
            priority
            className="object-cover"
            sizes="40px"
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 mt-2 font-sans">
        <DropdownMenuLabel className="font-normal border-b pb-2">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-bold text-primary">
              {header.welcome}، {user.name || header.userName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuItem asChild className="cursor-pointer mt-1">
          <Link
            href={`${session?.user.accountType === AccountType.CUSTOMER ? Routs.CUSTOMER_DASHBOARD : Routs.WORKER_DASHBOARD}/${Routs.PROFILE}`}
            className="flex items-center gap-2 w-full"
          >
            <User className="w-4 h-4" />
            <span>{header.profile}</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild className="cursor-pointer">
          <Link
            href={`${session?.user.accountType === AccountType.CUSTOMER ? Routs.CUSTOMER_DASHBOARD : Routs.WORKER_DASHBOARD}/${Routs.PROFILE}/${Routs.EDIT}`}
            className="flex items-center gap-2 w-full"
          >
            <Settings className="w-4 h-4" />
            <span>{header.settings}</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <Logout route={`/${Routs.LOGIN}`} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
