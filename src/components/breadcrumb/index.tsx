'use client';

import Link from '@/components/link';
import { usePathname } from 'next/navigation';
import { Routs } from '@/constants/enums';
import { footer } from '@/dictionaries/ar.json';

export default function Breadcrumb() {
  const pathname = usePathname();

  const routeToTranslationKey: Record<string, string> = {
    [Routs.FAQ]: footer.faq,
    [Routs.GUARANTEE]: footer.rights,
    [Routs.CONTACT_US]: footer.contactUs,
    [Routs.TERMS]: footer.terms,
    [Routs.PARTNERS]: footer.partners,
    [Routs.ARTICLES]: footer.articles,
    [Routs.HELP]: footer.helpCenter,
    [Routs.REGISTER]: footer.register,
    [Routs.BECOME_PARTNER]: footer.becomePartner,
    [Routs.CATEGORIES]: footer.allCategories,
  };

  const currentSegment = pathname.split('/').filter(Boolean).pop() || '';
  const title = routeToTranslationKey[currentSegment] || currentSegment;

  if (!currentSegment || currentSegment === '/') return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
      <nav className="flex items-center gap-2 text-xs md:text-sm font-medium justify-start">
        <Link
          href={Routs.ROOT}
          className="flex items-center gap-1.5 text-gray-400 hover:text-teal-600 transition-all duration-200"
        >
          <span>الرئيسية</span>
        </Link>

        <span className="text-gray-300 select-none mx-1 text-lg leading-none">
          ›
        </span>

        <span className="text-gray-600 cursor-default bg-gray-100/50 px-3 py-1 rounded-full border border-gray-200/50 shadow-sm">
          {title}
        </span>
      </nav>
    </div>
  );
}
