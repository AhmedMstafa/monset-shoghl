'use client';

import Link from 'next/link';
import { Handshake, ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const freelancePlatforms = dictionary.partnersPage.platforms;

export default function PartnersPage() {
  const t = dictionary.partnersPage;

=======

const freelancePlatforms = [
  {
    name: 'Upwork',
    url: 'https://www.upwork.com',
    logo: '/images/upwork.png',
    description:
      'المنصة العالمية الرائدة للمشاريع الكبيرة والتعاقدات طويلة الأمد.',
  },
  {
    name: 'مستقل - Mostaql',
    url: 'https://mostaql.com',
    logo: '/images/mostaql.png',
    description:
      'أكبر منصة عربية تجمع بين أصحاب المشاريع وأفضل المستقلين العرب.',
  },
  {
    name: 'Freelancer',
    url: 'https://www.freelancer.com',
    logo: '/images/freelancer.png',
    description: 'سوق عالمي ضخم للمسابقات والمشاريع في مختلف التخصصات.',
  },
  {
    name: 'خمسات - Khamsat',
    url: 'https://khamsat.com',
    logo: '/images/khamsat.svg',
    description:
      'السوق العربي الأول لبيع وشراء الخدمات المصغرة بأسعار تبدأ من 5$.',
  },
];

export default function PartnersPage() {
>>>>>>> develop
  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        <div className="bg-white border-b border-gray-100 pt-10 pb-12">
          <div className="max-w-5xl mx-auto px-6 text-right">
            <h1 className="text-3xl font-black text-gray-800 mb-3 tracking-tight">
<<<<<<< HEAD
              {t.pageTitle}
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t.pageDescription}
=======
              منصات موثوقة
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              إليك قائمة بأبرز منصات العمل الحر لمساعدتك في توسيع نطاق عملك
              المهني.
>>>>>>> develop
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {freelancePlatforms.map((site, i) => (
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                className="bg-white p-8 rounded-[2.5rem] border border-gray-100 flex items-center justify-between group hover:border-teal-400 hover:shadow-2xl hover:shadow-teal-900/5 transition-all duration-300"
              >
                <div className="bg-gray-50 p-3 rounded-2xl group-hover:bg-teal-50 transition-all duration-300">
                  <ExternalLink className="w-5 h-5 text-gray-300 group-hover:text-teal-600 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </div>

                <div className="flex items-center gap-6 text-right">
                  <div>
                    <h3 className="text-gray-800 font-bold text-base mb-1 group-hover:text-teal-600 transition-colors">
                      {site.name}
                    </h3>
                    <p className="text-gray-400 text-[11px] leading-relaxed max-w-[220px]">
                      {site.description}
                    </p>
                  </div>
                  <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center p-4 group-hover:bg-white transition-all duration-300 shadow-sm group-hover:shadow-md border border-transparent group-hover:border-teal-50">
                    <img
                      src={site.logo}
                      alt={site.name}
                      className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 scale-90 group-hover:scale-100"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Tip Card */}
          <div className="bg-white rounded-[2.5rem] border border-dashed border-gray-200 p-10 text-center mb-16 relative">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#f7f7f7] px-4">
              <Sparkles className="w-10 h-10 text-teal-500 opacity-50" />
            </div>
            <h3 className="text-gray-700 font-bold mb-2 text-lg">
<<<<<<< HEAD
              {t.tipTitle}
            </h3>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
              {t.tipDescription}
=======
              نصيحة للمستقلين
            </h3>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
              التواجد في أكثر من منصة يزيد من فرصك، لكن احرص دائماً على بناء
              معرض أعمال (Portfolio) قوي وموحد يعكس مهاراتك الحقيقية.
>>>>>>> develop
            </p>
          </div>

          <div className="bg-teal-600 rounded-[3rem] p-10 md:p-16 text-center text-white shadow-2xl shadow-teal-900/20 relative overflow-hidden group">
            <div className="relative z-10">
              <Handshake className="w-16 h-16 mx-auto mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500" />
              <h2 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-wide">
<<<<<<< HEAD
                {t.partnerCtaTitle}
              </h2>
              <p className="text-teal-50 text-sm max-w-xl mx-auto mb-10 opacity-90 leading-loose">
                {t.partnerCtaDescription}
=======
                هل تملك منصة عمل حر؟
              </h2>
              <p className="text-teal-50 text-sm max-w-xl mx-auto mb-10 opacity-90 leading-loose">
                نحن نرحب دائماً بالتعاون مع المنصات التي تخدم مجتمع المستقلين
                العرب وتساهم في تطوير سوق العمل.
>>>>>>> develop
              </p>
              <Link
                href="/contact"
                className="inline-flex bg-white text-teal-600 px-12 py-4 rounded-2xl font-bold hover:bg-teal-50 transition-all shadow-lg active:scale-95 items-center gap-3 mx-auto"
              >
                <ArrowLeft className="w-4 h-4 rotate-0" />
<<<<<<< HEAD
                {t.partnerCtaButton}
=======
                تواصل معنا للإضافة
>>>>>>> develop
              </Link>
            </div>

            <div className="absolute -left-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors"></div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl group-hover:bg-teal-300/30 transition-colors"></div>
          </div>
        </div>
      </div>
    </>
  );
}
