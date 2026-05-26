<<<<<<< HEAD
import { Button } from '@/components/ui/button';
import dictionary from '@/dictionaries/ar.json';

export default function Home() {
  const t = dictionary.mainPage;

  return (
    <main>
      <h1>{t.greeting}</h1>
      <Button className="text-accent bg-primary">{t.testButton}</Button>
    </main>
=======
import Image from 'next/image';
import HeroSection from '@/components/landing/hero-section';
import QuoteSection from '@/components/landing/quote-section';
import ServiceCard from '@/components/landing/services-card';
import { getAllAdsAction } from '@/lib/actions/ad';
import Link from '@/components/link';
import { Routs } from '@/constants/enums';
import { landing } from '@/dictionaries/ar.json';

export default async function LandingPage() {
  const res = await getAllAdsAction();
  const ads = ((res?.data as any[]) || []).slice(0, 4);

  return (
    <div
      className="min-h-screen bg-white"
    >
      <HeroSection />

      <div className="text-center pt-16 bg-[#f4f7f9]">
        <h2 className="text-2xl md:text-3xl font-black text-[#004261]">
          {landing.mainPage.whyQuoteTitle}
        </h2>
      </div>

      <QuoteSection />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="relative w-full h-auto aspect-[16/9] max-w-4xl mx-auto">
            <Image
              src="/images/how-it-works-section.png"
              alt={landing.howItWorks.imageAlt}
              width={1200}
              height={675}
              className="object-contain w-full h-full"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-6 text-center space-y-12">
          <div className="space-y-2">
            <span className="text-[#1EAAAD] font-bold text-xs block">
              {landing.mainPage.servicesLabel}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-[#004261]">
              {landing.mainPage.servicesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ads.map((ad: any) => (
              <ServiceCard key={ad.id} ad={ad} />
            ))}
          </div>

          <div className="pt-4">
            <Link
              href={Routs.ADVERTISEMENTS}
              className="inline-block bg-[#1EAAAD] hover:bg-[#199295] text-white font-bold px-12 py-3 rounded-xl transition-colors text-xs shadow-md shadow-teal-500/10"
            >
              {landing.mainPage.viewAll}
            </Link>
          </div>
        </div>
      </section>
    </div>
>>>>>>> develop
  );
}