// components/QuoteSection.tsx
import { Clock, TrendingUp } from 'lucide-react';
import { landing } from '@/dictionaries/ar.json';

export default function QuoteSection() {
  return (
    <section className="pb-20 pt-10 bg-[#f4f7f9]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8 order-1">
            <div className="space-y-2">
              <span className="text-[#1EAAAD] font-bold text-xs tracking-wide block">
                {landing.quoteSection.infoLabel}
              </span>
              <div className="inline-block relative pb-3">
                <h3 className="text-2xl md:text-3xl font-black text-[#004261]">
                  {landing.quoteSection.title}
                </h3>
                <span className="absolute bottom-0 right-0 w-12 h-[3px] bg-[#1EAAAD] rounded-full"></span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-gray-600 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="font-extrabold text-[#1EAAAD] whitespace-nowrap">
                  {landing.quoteSection.reasons.first} :
                </span>
                <span>{landing.quoteSection.reasons.firstDesc}</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="font-extrabold text-[#1EAAAD] whitespace-nowrap">
                  {landing.quoteSection.reasons.second} :
                </span>
                <span>{landing.quoteSection.reasons.secondDesc}</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="font-extrabold text-[#1EAAAD] whitespace-nowrap">
                  {landing.quoteSection.reasons.third} :
                </span>
                <span>{landing.quoteSection.reasons.thirdDesc}</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="font-extrabold text-[#1EAAAD] whitespace-nowrap">
                  {landing.quoteSection.reasons.fourth} :
                </span>
                <span>{landing.quoteSection.reasons.fourthDesc}</span>
              </li>
            </ul>

            <div className="relative rounded-[32px] overflow-hidden shadow-2xl aspect-video bg-black border-4 border-white">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/gW22hVe5_fI?autoplay=0&mute=0"
                title="Business Stock Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 order-2">
            <div className="bg-white p-8 rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-gray-100 space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#004261] mb-2 mr-1">
                  {landing.quoteSection.form.titleLabel}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3.5 bg-[#f8fafc] border border-gray-100 rounded-2xl text-xs focus:outline-none focus:border-[#1EAAAD] focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#004261] mb-2 mr-1">
                  {landing.quoteSection.form.descriptionLabel}
                </label>
                <textarea
                  placeholder={landing.quoteSection.form.descriptionPlaceholder}
                  rows={4}
                  className="w-full px-4 py-3.5 bg-[#f8fafc] border border-gray-100 rounded-2xl text-xs focus:outline-none focus:border-[#1EAAAD] focus:bg-white transition-all resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-[#1EAAAD] hover:bg-[#199295] text-white font-bold py-3.5 rounded-2xl text-xs transition-colors shadow-md shadow-teal-500/10">
                {landing.quoteSection.form.nextButton}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[24px] border border-gray-50 shadow-sm text-center space-y-3">
                <div className="w-12 h-12 bg-teal-50/60 text-[#1EAAAD] rounded-2xl flex items-center justify-center mx-auto">
                  <Clock size={24} />
                </div>
                <h4 className="font-bold text-[#004261] text-xs">
                  {landing.quoteSection.benefits.timeSavingTitle}
                </h4>
              </div>
              <div className="bg-white p-6 rounded-[24px] border border-gray-50 shadow-sm text-center space-y-3">
                <div className="w-12 h-12 bg-teal-50/60 text-[#1EAAAD] rounded-2xl flex items-center justify-center mx-auto">
                  <TrendingUp size={24} />
                </div>
                <h4 className="font-bold text-[#004261] text-xs">
                  {landing.quoteSection.benefits.growthTitle}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
