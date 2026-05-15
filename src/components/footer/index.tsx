import Image from 'next/image';
import Link from '../link';
import { Routs } from '@/constants/enums';
import { footer } from '@/dictionaries/ar.json';
import { Facebook, Twitter, Instagram, Ghost } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#073F58] text-white pt-16 pb-8 px-4 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/footer-Image.svg"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="container relative z-10 mx-auto">
        <div
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 text-center lg:text-right"
          dir="rtl"
        >
          <div className="space-y-8">
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-[130px] h-[55px]">
                <Image
                  src="/images/main-logo-footer.svg"
                  alt="logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="space-y-4 text-center lg:text-right">
              <h3 className="font-bold text-lg text-primary">
                {footer.aboutShogl}
              </h3>
              <ul className="space-y-2 text-sm text-sky-100/80">
                <li>
                  <Link
                    href={`/${Routs.TERMS}`}
                    className="hover:text-white transition-colors"
                  >
                    {footer.terms}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${Routs.GUARANTEE}`}
                    className="hover:text-white transition-colors"
                  >
                    {footer.rights}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${Routs.FAQ}`}
                    className="hover:text-white transition-colors"
                  >
                    {footer.faq}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:mt-[93px]">
            <h3 className="font-bold text-lg text-primary">{footer.links}</h3>
            <ul className="space-y-2 text-sm text-sky-100/80">
              <li>
                <Link
                  href={`/${Routs.HELP}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.helpCenter}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${Routs.ARTICLES}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.articles}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${Routs.PARTNERS}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.partners}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 lg:mt-[93px]">
            <h3 className="font-bold text-lg text-primary">{footer.pages}</h3>
            <ul className="space-y-2 text-sm text-sky-100/80">
              <li>
                <Link
                  href={`/${Routs.REGISTER}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.register}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${Routs.BECOME_PARTNER}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.becomePartner}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${Routs.CATEGORIES}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.allCategories}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${Routs.CONTACT_US}`}
                  className="hover:text-white transition-colors"
                >
                  {footer.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 lg:mt-[93px]">
            <h3 className="font-bold text-lg text-primary text-center lg:text-right">
              {footer.downloadApp}
            </h3>
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <Link
                href="/"
                className="relative block w-[140px] h-[42px] hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/available-on-the-app-store.svg"
                  alt="App Store"
                  fill
                  className="object-contain"
                />
              </Link>

              <Link
                href="/"
                className="relative block w-[140px] h-[42px] hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/google-play-badge-2022-2.svg"
                  alt="Google Play"
                  fill
                  className="object-contain"
                />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:mt-[93px]">
            <h3 className="font-bold text-lg text-primary text-center lg:text-right">
              {footer.followUs}
            </h3>
            <div className="flex flex-row-reverse justify-center lg:justify-end gap-5">
              <Facebook className="w-6 h-6 text-sky-200 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-sky-200 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-sky-200 hover:text-white cursor-pointer transition-colors" />
              <Ghost className="w-6 h-6 text-sky-200 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-xs text-sky-200/50 font-light tracking-wide">
          <p>
            {footer.copyRights} &copy; {currentYear} | Shogl Platform by lun
            startup studio
          </p>
        </div>
      </div>
    </footer>
  );
}
