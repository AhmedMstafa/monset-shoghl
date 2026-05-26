'use client';

import { EllipsisVertical, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { setQRModalOpen } from '@/redux/features/worker-ui-slice';
import dictionary from '@/dictionaries/ar.json';
interface TopActionNavbarProps {
  backLink?: string;
  shareLink?: string;
  settingsLink?: string;
}

export default function TopActionNavbar({ shareLink }: TopActionNavbarProps) {
  const dispatch = useDispatch();
  const t = dictionary.topActionNavbar;

  const handleShare = (e: React.MouseEvent) => {
    if (shareLink) {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.origin + shareLink);
      alert(t.shareCopied);
    }
  };

  return (
    <div className="h-56 bg-[#004261] w-full" dir="rtl">
      <div className="container mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => dispatch(setQRModalOpen(true))}
            type="button"
            className="flex items-center justify-center rounded-lg bg-[#1EAAAD] hover:bg-[#1EAAAD]/85 text-white border-none w-9 h-9 transition-all duration-200"
          >
            <EllipsisVertical size={17} />
          </button>

          <Link
            href={shareLink || '#'}
            onClick={handleShare}
            className="flex items-center justify-center rounded-lg bg-[#1EAAAD] hover:bg-[#1EAAAD]/85 text-white border-none w-9 h-9 transition-all duration-200"
          >
            <Share2 size={17} />
          </Link>
        </div>
      </div>
      <div className="sr-only">{t.mobileMenuDescription}</div>
    </div>
  );
}
