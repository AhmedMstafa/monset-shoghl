import { CheckCircle2, Briefcase, Clock, ShieldCheck } from 'lucide-react';
import HeroFeature from './hero-feature';
import Link from '@/components/link';
import { Routs } from '@/constants/enums';
import { landing } from '@/dictionaries/ar.json';

export default function HeroSection() {
  return (
    <section className="relative bg-[#093c56] text-white min-h-[500px] flex items-center rounded-br-[60px] md:rounded-br-[100px] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-8 relative z-10 flex flex-col justify-between min-h-[440px]">
        <div className="flex flex-col md:flex-row items-center justify-start gap-8 w-full mt-6">
          <div className="w-full md:max-w-2xl space-y-6 text-right">
            <h1 className="text-4xl md:text-5xl font-black leading-tight flex items-center justify-start gap-3 text-white">
              {landing.heroSection.title}{' '}
              <span className="text-[#1EAAAD]">
                {landing.heroSection.titleHighlight}
              </span>
            </h1>
            <p className="text-sm md:text-base text-gray-200/90 leading-relaxed max-w-xl font-medium">
              {landing.heroSection.description}
            </p>
            <div className="pt-2">
              <Link
                href={Routs.TERMS}
                className="inline-block bg-white text-[#093c56] hover:bg-gray-100 font-bold px-12 py-2.5 rounded-xl text-xs shadow-md transition-all duration-300"
              >
                {landing.heroSection.aboutButton}
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10 mt-16 text-[11px] text-gray-200">
          <HeroFeature
            Icon={CheckCircle2}
            text={landing.heroSection.features.concept}
          />
          <HeroFeature
            Icon={Briefcase}
            text={landing.heroSection.features.freedom}
          />
          <HeroFeature
            Icon={Clock}
            text={landing.heroSection.features.timeValue}
          />
          <HeroFeature
            Icon={ShieldCheck}
            text={landing.heroSection.features.comprehensiveness}
          />
        </div>
      </div>
    </section>
  );
}
