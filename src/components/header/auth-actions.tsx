import { auth } from '@/lib/auth';
import { AccountType, Routs } from '@/constants/enums';
import Link from '@/components/link';
import { Button } from '../ui/button';
import { header } from '@/dictionaries/ar.json';
import HeaderIcons from './header-icons';
import UserMenu from './user-menu';

export default async function AuthActions() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <div className="flex gap-5 justify-between flex-row-reverse lg:flex-row">
      <HeaderIcons />
      <div className="flex justify-center">
        <div className="flex flex-row-reverse grow items-center gap-2.5">
          {isLoggedIn ? (
            <>
              <Button className="bg-foreground hover:bg-foreground/90 text-primary-foreground font-normal px-6 rounded-lg transition-all duration-300 active:scale-95 shadow-sm">
                {session.user.accountType === AccountType.WORKER ? (
                  <Link href={Routs.ADD_POST}>{header.addPost}</Link>
                ) : (
                  <Link href={`/${Routs.ADD_REQUEST}`}>{header.addOrder}</Link>
                )}
              </Button>

              <UserMenu user={session.user} />
            </>
          ) : (
            <>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-normal px-6 rounded-lg shadow-sm">
                <Link href={Routs.REGISTER}>{header.beAWorker}</Link>
              </Button>
              <Button
                variant="ghost"
                className="text-foreground font-normal hover:bg-foreground/10"
              >
                <Link href={Routs.LOGIN}>{header.login}</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
