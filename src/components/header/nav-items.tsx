import Image from 'next/image';
import Link from '../link';
import { Routs } from '@/constants/enums';
import { header } from '@/dictionaries/ar.json';
import { Menu } from 'lucide-react';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const links = [
  { title: header.homePage, href: Routs.ROOT },
  { title: header.advertisements, href: Routs.ADVERTISEMENTS },
  { title: header.requests, href: Routs.REQUESTS },
  { title: header.workers, href: Routs.WORKERS },
  { title: header.contactUs, href: Routs.CONTACT_US },
];

export default function NavItems() {
  return (
    <ul className="h-full flex items-center justify-between md:justify-start md:gap-6 lg:gap-10 flex-row-reverse md:flex-row">
      <li>
        <Link
          className="relative block w-[100px] h-10 hover:opacity-80 transition-opacity"
          href={Routs.ROOT}
        >
          <Image
            src="/images/main-logo.webp"
            alt="logo"
            fill
            priority
            sizes="100px"
            className="object-contain"
          />
        </Link>
      </li>

      <div className="hidden md:flex items-center gap-5 lg:gap-8">
        {links.map(({ href, title }) => (
          <li key={href}>
            <Link
              href={`/${href}`}
              className="text-foreground/80 hover:text-primary transition-colors duration-300 text-sm lg:text-base font-medium relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              {title}
            </Link>
          </li>
        ))}
      </div>

      <Sheet>
        <SheetTrigger className="md:hidden p-2 hover:bg-border/50 rounded-md transition-colors">
          <Menu className="cursor-pointer text-foreground" />
        </SheetTrigger>
        <SheetContent side="right" className="w-[300px]">
          <SheetDescription className="sr-only">
            قائمة التنقل الجانبية لمنصة شغل
          </SheetDescription>
          <SheetTitle className="text-right pr-6 font-heading text-primary"></SheetTitle>
          <ul className="mt-10 flex flex-col gap-6 text-right pr-6">
            {links.map(({ href, title }) => (
              <li key={href}>
                <SheetClose asChild>
                  <Link
                    href={`/${href}`}
                    className="text-foreground hover:text-primary text-lg transition-colors block border-b border-border/50 pb-2"
                  >
                    {title}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </ul>
  );
}
