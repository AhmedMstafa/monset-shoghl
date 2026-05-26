'use client';

import {
  Code2,
  Palette,
  Megaphone,
  PenTool,
  Layout,
  BarChart3,
  Video,
  Headphones,
  Languages,
  Search,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';
=======
>>>>>>> develop

const categories = [
  {
    name: 'برمجة وتطوير',
    icon: <Code2 size={32} />,
    count: '1,240 مشروع',
    description: 'تطوير المواقع، تطبيقات الموبايل، والأنظمة البرمجية.',
  },
  {
    name: 'تصميم وجرافيك',
    icon: <Palette size={32} />,
    count: '850 مشروع',
    description: 'تصميم الهويات البصرية، الشعارات، وتجربة المستخدم.',
  },
  {
    name: 'تسويق إلكتروني',
    icon: <Megaphone size={32} />,
    count: '620 مشروع',
    description: 'إدارة الحملات الإعلانية، SEO، وصناعة المحتوى.',
  },
  {
    name: 'كتابة وترجمة',
    icon: <PenTool size={32} />,
    count: '430 مشروع',
    description: 'كتابة المحتوى الإبداعي، المقالات، والترجمة الاحترافية.',
  },
  {
    name: 'إدارة وأعمال',
    icon: <BarChart3 size={32} />,
    count: '310 مشروع',
    description: 'إدخال البيانات، دراسات الجدوى، والاستشارات الإدارية.',
  },
  {
    name: 'فيديو وأنميشن',
    icon: <Video size={32} />,
    count: '290 مشروع',
    description: 'مونتاج الفيديو، الموشن جرافيك، وتصوير المنتجات.',
  },
  {
    name: 'صوتيات',
    icon: <Headphones size={32} />,
    count: '150 مشروع',
    description: 'التسجيل الصوتي، هندسة الصوت، والبودكاست.',
  },
  {
    name: 'لغات وترجمة',
    icon: <Languages size={32} />,
    count: '210 مشروع',
    description: 'ترجمة فورية، تدقيق لغوي، وتعليم لغات.',
  },
];

export default function CategoriesPage() {
<<<<<<< HEAD
  const t = dictionary.categoriesPage;

=======
>>>>>>> develop
  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        <div className="bg-white border-b border-gray-100 pt-12 pb-16">
          <div className="max-w-5xl mx-auto px-6 text-right">
            <h1 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">
<<<<<<< HEAD
              {t.pageTitle}
            </h1>
            <p className="text-gray-500 text-sm mb-10">
              {t.pageDescription}
=======
              تصفح المجالات
            </h1>
            <p className="text-gray-500 text-sm mb-10">
              استكشف آلاف الفرص في مختلف التخصصات الإبداعية والتقنية.
>>>>>>> develop
            </p>

            <div className="relative max-w-2xl ml-auto group">
              <Input
                type="text"
<<<<<<< HEAD
                placeholder={t.searchPlaceholder}
=======
                placeholder="عن ماذا تبحث؟ (مثلاً: تصميم سيرة ذاتية)..."
>>>>>>> develop
                className="w-full h-15 pr-14 pl-6 rounded-2xl border-gray-200 shadow-sm focus-visible:ring-teal-500 text-right text-sm transition-all group-hover:border-teal-200"
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-teal-600 transition-colors" />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-teal-900/5 hover:border-teal-500/20 transition-all duration-300 group cursor-pointer flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-[1.5rem] bg-gray-50 text-teal-600 flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-teal-600 group-hover:text-white group-hover:rotate-[10deg] group-hover:scale-110 shadow-inner">
                  {cat.icon}
                </div>

                <h3 className="text-gray-800 font-bold text-base mb-3 group-hover:text-teal-600 transition-colors">
                  {cat.name}
                </h3>

                <p className="text-gray-400 text-[11px] leading-relaxed mb-6 line-clamp-2 px-2">
                  {cat.description}
                </p>

                <div className="mt-auto bg-gray-50 px-5 py-2 rounded-full text-gray-500 text-[10px] font-black group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors border border-transparent group-hover:border-teal-100">
                  {cat.count}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-10 flex flex-col md:flex-row-reverse items-center justify-between gap-10 shadow-sm relative overflow-hidden group">
            <div className="text-right flex-1 z-10">
              <h2 className="text-2xl font-black text-gray-800 mb-3">
<<<<<<< HEAD
                {t.missingSkillTitle}
              </h2>
              <p className="text-gray-500 text-sm leading-loose mb-8 max-w-xl">
                {t.missingSkillDescription}
              </p>
              <button className="bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-lg active:scale-95 flex items-center gap-2 mr-auto md:mr-0">
                {t.addServiceButton}
=======
                هل تمتلك مهارة لم نذكرها هنا؟
              </h2>
              <p className="text-gray-500 text-sm leading-loose mb-8 max-w-xl">
                سواء كنت محترفاً في مجال نادر أو مبتدئاً طموحاً، منصة "شغل" تفتح
                لك الأبواب لعرض خدماتك المبتكرة والوصول للعملاء المناسبين في
                الوطن العربي.
              </p>
              <button className="bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-lg active:scale-95 flex items-center gap-2 mr-auto md:mr-0">
                أضف خدمتك الآن
>>>>>>> develop
              </button>
            </div>

            <div className="w-40 h-40 bg-teal-50 rounded-[2rem] flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-500">
              <Layout className="w-16 h-16 text-teal-600 opacity-40 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-teal-200/20 rounded-full blur-2xl -z-10 group-hover:bg-teal-400/20 transition-colors"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
