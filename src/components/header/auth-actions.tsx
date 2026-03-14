import { Routs } from '@/constants/enums';
import Link from '@/components/link';
import { Button } from '../ui/button';
import { header } from '@/dictionaries/ar.json';
import HeaderIcons from './header-icons';

export default function AuthActions() {
  return (
    <div className="flex gap-5 justify-between flex-row-reverse lg:flex-row">
      <HeaderIcons />
      <div className="flex justify-center">
        <div className="flex grow items-center gap-2.5">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-normal px-6 rounded-lg transition-all duration-300 active:scale-95 shadow-sm">
            <Link href={Routs.BE_A_WORKER}>{header.beAWorker}</Link>
          </Button>
          <Button
            variant="ghost"
            className="text-foreground font-normal hover:bg-foreground/10 hover:text-foreground transition-colors duration-300"
          >
            <Link href={Routs.LOGIN}>{header.login}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
