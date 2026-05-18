import { EllipsisVertical, Share2 } from 'lucide-react';
import Link from '../link';

export default function TopActionNavbar() {
  return (
    <div className="h-56 bg-[#004261] w-full" dir="rtl">
      <div className="container mx-auto px-4 py-5 flex justify-start gap-2">
        <Link
          href="/settings"
          className="flex items-center justify-center rounded-lg bg-[#1EAAAD] hover:bg-[#1EAAAD]/85 text-white border-none w-9 h-9 transition-all duration-200"
        >
          <EllipsisVertical size={17} />
        </Link>
        <Link
          href="/"
          className="flex items-center justify-center rounded-lg bg-[#1EAAAD] hover:bg-[#1EAAAD]/85 text-white border-none w-9 h-9 transition-all duration-200"
        >
          <Share2 size={17} />
        </Link>
      </div>
    </div>
  );
}
