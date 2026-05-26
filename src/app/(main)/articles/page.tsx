'use client';

import { Clock, User, Tag, ArrowRight, Search, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';
=======
>>>>>>> develop

const articles = [
  {
    id: 1,
    title: 'أفضل 10 مهارات برمجية مطلوبة في سوق العمل الحر 2026',
    excerpt:
      'تعرف على اللغات والتقنيات التي يتزايد عليها الطلب وكيف تبدأ في تعلمها لضمان دخل مستدام من منزلك...',
    category: 'برمجة',
    author: 'أحمد علي',
    date: '15 مايو 2026',
    readTime: '5 دقائق',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    title: 'كيف تدير وقتك بفاعلية كمستقل وتتجنب الاحتراق الوظيفي؟',
    excerpt:
      'إليك استراتيجيات مجربة لتنظيم يومك العملي وتحقيق التوازن الصعب بين حياتك الشخصية والمهنية...',
    category: 'إنتاجية',
    author: 'سارة محمود',
    date: '12 مايو 2026',
    readTime: '7 دقائق',
    image:
      'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3,
    title: 'دليلك الشامل لتسعير خدماتك في منصة شغل بشكل عادل',
    excerpt:
      'خطوات عملية لحساب قيمة ساعتك المهنية وكيفية تقديم عروض احترافية لا يمكن رفضها من أصحاب المشاريع...',
    category: 'عمل حر',
    author: 'محمد حسن',
    date: '10 مايو 2026',
    readTime: '6 دقائق',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600',
  },
];

export default function ArticlesPage() {
<<<<<<< HEAD
  const t = dictionary.articlesPage;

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
            <p className="text-gray-500 text-sm mb-10 opacity-80">
              {t.pageDescription}
=======
              المدونة والدروس
            </h1>
            <p className="text-gray-500 text-sm mb-10 opacity-80">
              مقالات تعليمية ونصائح من خبراء العمل الحر لمساعدتك على النجاح في
              مسيرتك المهنية.
>>>>>>> develop
            </p>

            <div className="relative max-w-2xl ml-auto group">
              <Input
                type="text"
<<<<<<< HEAD
                placeholder={t.searchPlaceholder}
=======
                placeholder="ابحث عن مقال أو موضوع..."
>>>>>>> develop
                className="w-full h-15 pr-14 pl-6 rounded-2xl border-gray-200 shadow-sm focus-visible:ring-teal-500 text-right text-sm transition-all group-hover:border-teal-200"
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-teal-600 transition-colors" />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-6 mb-8 no-scrollbar justify-start md:justify-end flex-row-reverse">
<<<<<<< HEAD
            {t.categories.map((cat, i) => (
              <button
                key={i}
                className={`px-6 py-2.5 rounded-full text-xs font-black transition-all whitespace-nowrap border ${
                  i === 0
                    ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-900/20'
                    : 'bg-white text-gray-500 hover:bg-teal-50 hover:text-teal-600 border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
=======
            {['كل المقالات', 'برمجة', 'تصميم', 'تسويق', 'عمل حر', 'نصائح'].map(
              (cat, i) => (
                <button
                  key={i}
                  className={`px-6 py-2.5 rounded-full text-xs font-black transition-all whitespace-nowrap border ${
                    i === 0
                      ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-900/20'
                      : 'bg-white text-gray-500 hover:bg-teal-50 hover:text-teal-600 border-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ),
            )}
>>>>>>> develop
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-teal-900/5 hover:-translate-y-2 transition-all duration-500 group cursor-pointer flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-5 right-5 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-teal-600 flex items-center gap-1.5 shadow-sm">
                    <Tag size={12} className="text-teal-500" />
                    {article.category}
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 mb-4 justify-end">
                    <span className="flex items-center gap-1.5">
                      {article.readTime}{' '}
                      <Clock size={12} className="text-gray-300" />
                    </span>
                    <span className="flex items-center gap-1.5">
                      {article.author}{' '}
                      <User size={12} className="text-gray-300" />
                    </span>
                  </div>

                  <h3 className="text-gray-800 font-bold text-lg mb-3 leading-snug group-hover:text-teal-600 transition-colors text-right">
                    {article.title}
                  </h3>

                  <p className="text-gray-400 text-[11px] leading-relaxed text-right mb-8 line-clamp-2 opacity-90">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-5 border-t border-gray-50 mt-auto">
                    <div className="bg-teal-50 text-teal-600 p-2.5 rounded-xl transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:rotate-12">
                      <ArrowRight size={18} className="rotate-180" />
                    </div>
                    <span className="text-xs font-black text-gray-400 group-hover:text-teal-700 transition-colors">
<<<<<<< HEAD
                      {t.readMore}
=======
                      اقرأ المقال كاملاً
>>>>>>> develop
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[3.5rem] p-12 border border-gray-100 flex flex-col items-center text-center shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 group-hover:bg-teal-100 transition-colors"></div>

            <div className="bg-teal-50 p-5 rounded-[2rem] mb-6 relative z-10">
              <Sparkles className="w-8 h-8 text-teal-600" />
            </div>

            <h2 className="text-2xl font-black text-gray-800 mb-3 relative z-10">
<<<<<<< HEAD
              {t.newsletterTitle}
            </h2>
            <p className="text-gray-500 text-sm mb-10 max-w-md leading-relaxed relative z-10">
              {t.newsletterDescription}
=======
              اشترك في النشرة البريدية
            </h2>
            <p className="text-gray-500 text-sm mb-10 max-w-md leading-relaxed relative z-10">
              احصل على إشعارات بأحدث المقالات، الدروس، والفرص الحصرية مباشرة في
              بريدك الإلكتروني.
>>>>>>> develop
            </p>

            <div className="flex flex-col md:flex-row-reverse gap-4 w-full max-w-lg relative z-10">
              <input
                type="email"
<<<<<<< HEAD
                placeholder={t.newsletterPlaceholder}
                className="flex-[2] bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm text-right focus:ring-2 focus:ring-teal-500 outline-none shadow-inner transition-all"
              />
              <button className="flex-1 bg-teal-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/10 active:scale-95 whitespace-nowrap">
                {t.newsletterButton}
=======
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-[2] bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm text-right focus:ring-2 focus:ring-teal-500 outline-none shadow-inner transition-all"
              />
              <button className="flex-1 bg-teal-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/10 active:scale-95 whitespace-nowrap">
                اشترك الآن
>>>>>>> develop
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
