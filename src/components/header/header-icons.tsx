import { MessageSquareText, BellRing } from 'lucide-react';
import { Routs } from '@/constants/enums';
import Link from '@/components/link';

export default function HeaderIcons() {
  return (
    <div className="flex items-center gap-4">
      <Link href={Routs.MESSAGES}>
        <div className="rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <MessageSquareText
            size={18}
            strokeWidth={1.5}
            className="text-primary/80"
          />
        </div>
      </Link>

      <Link href={Routs.NOTIFICATIONS}>
        <div className="relative rounded-md p-2 bg-border/40 hover:bg-border/70 transition-colors duration-300">
          <BellRing size={18} strokeWidth={1.5} className="text-primary/80" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-background"></span>
        </div>
      </Link>
    </div>
  );
}
