'use client';

import {
  Search,
  ShieldCheck,
  Package,
  CreditCard,
  Users,
  Settings,
  PhoneCall,
  ChevronLeft,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const categories = dictionary.helpPage.categories.map((item) => ({
  ...item,
  icon:
    item.title === 'الحساب والأمان'
      ? <ShieldCheck className="w-8 h-8" />
      : item.title === 'الطلبات والتسليم'
      ? <Package className="w-8 h-8" />
      : item.title === 'الدفع والفواتير'
      ? <CreditCard className="w-8 h-8" />
      : item.title === 'الشركاء والعملاء'
      ? <Users className="w-8 h-8" />
      : item.title === 'المشكلات التقنية'
      ? <Settings className="w-8 h-8" />
      : <PhoneCall className="w-8 h-8" />,
}));

const popularArticles = dictionary.helpPage.popularArticles;

export default function HelpCenterPage() {
  const t = dictionary.helpPage;

=======

const categories = [
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'الحساب والأمان',
    description: 'إدارة حسابك، كلمة المرور، وإعدادات الخصوصية',
    count: 12,
  },
  {
    icon: <Package className="w-8 h-8" />,
    title: 'الطلبات والتسليم',
    description: 'تتبع مشاريعك ومعرفة آلية استلام الأعمال',
    count: 8,
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: 'الدفع والفواتير',
    description: 'كل ما يخص شحن الرصيد وسحب الأرباح',
    count: 10,
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'الشركاء والعملاء',
    description: 'دليل التعامل بين المشتغل وصاحب المشروع',
    count: 6,
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: 'المشكلات التقنية',
    description: 'حلول برمجية للمشاكل الشائعة في المنصة',
    count: 9,
  },
  {
    icon: <PhoneCall className="w-8 h-8" />,
    title: 'التواصل مع الدعم',
    description: 'كيفية فتح تذكرة دعم والتحدث مع الفريق',
    count: 4,
  },
];

const popularArticles = [
  'كيف أقوم بتوثيق حسابي بالهوية الوطنية؟',
  'ما هي عمولة منصة شغل على المشاريع؟',
  'كيف يمكنني استرداد أموالي في حال إلغاء الطلب؟',
  'طريقة إضافة مهارات جديدة لملفي الشخصي',
  'كيف أضمن حقي عند التعامل مع مشتغل جديد؟',
];

export default function HelpCenterPage() {
>>>>>>> develop
  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        <div className="bg-white border-b border-gray-100 pt-12 pb-20">
          <div className="max-w-5xl mx-auto px-6 text-right">
            <h1 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">
<<<<<<< HEAD
              {t.pageTitle}
            </h1>
            <p className="text-gray-500 text-sm mb-10">
              {t.pageDescription}
=======
              مركز المساعدة
            </h1>
            <p className="text-gray-500 text-sm mb-10">
              أهلاً بك، كيف يمكننا مساعدتك اليوم؟
>>>>>>> develop
            </p>

            <div className="relative max-w-2xl ml-auto group">
              <Input
                type="text"
<<<<<<< HEAD
                placeholder={t.searchPlaceholder}
=======
                placeholder="ابحث عن حل لمشكلتك (مثلاً: سحب الأرباح)..."
>>>>>>> develop
                className="w-full h-16 pr-14 pl-6 rounded-[1.25rem] border-gray-200 shadow-sm focus-visible:ring-teal-500 text-right text-base transition-all group-hover:shadow-md"
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6 group-focus-within:text-teal-600 transition-colors" />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-white p-7 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all cursor-pointer group"
              >
                <div className="bg-teal-50 w-16 h-16 rounded-[1.25rem] flex items-center justify-center mb-6 group-hover:bg-teal-600 transition-all duration-300">
                  <div className="text-teal-600 group-hover:text-white transition-colors duration-300">
                    {cat.icon}
                  </div>
                </div>

                <h3 className="text-gray-800 font-bold mb-3 group-hover:text-teal-600 transition-colors text-base">
                  {cat.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 h-10 overflow-hidden">
                  {cat.description}
                </p>
                <div className="text-teal-600 text-[11px] font-bold bg-teal-50 px-4 py-1.5 rounded-full group-hover:bg-teal-100 transition-colors">
                  {cat.count} مقال تعليمي
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-12">
            <div className="p-8 border-b border-gray-50 bg-gray-50/30">
              <h2 className="text-lg font-bold text-gray-800 text-right">
<<<<<<< HEAD
                {t.popularArticlesHeading}
=======
                الأسئلة الأكثر شيوعاً
>>>>>>> develop
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {popularArticles.map((article, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-6 hover:bg-teal-50/30 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-4 text-right flex-row-reverse">
                    <span className="text-gray-600 text-sm font-medium group-hover:text-teal-700 transition-colors">
                      {article}
                    </span>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-300 group-hover:text-teal-600 group-hover:-translate-x-2 transition-all" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-teal-600 rounded-[2.5rem] p-10 text-center text-white relative overflow-hidden shadow-2xl shadow-teal-900/10 group">
            <div className="relative z-10">
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm group-hover:scale-110 transition-transform">
                <PhoneCall className="w-8 h-8 text-white" />
              </div>
<<<<<<< HEAD
              <h3 className="text-2xl font-bold mb-3">{t.supportTitle}</h3>
              <p className="text-teal-50 text-sm mb-10 opacity-90">
                {t.supportDescription}
              </p>
              <button className="bg-white text-teal-600 px-12 py-4 rounded-2xl font-bold hover:bg-teal-50 transition-all shadow-lg active:scale-95 flex items-center gap-2 mx-auto">
                {t.supportButton}
=======
              <h3 className="text-2xl font-bold mb-3">لم تجد إجابة لسؤالك؟</h3>
              <p className="text-teal-50 text-sm mb-10 opacity-90">
                فريق الدعم الفني متواجد لمساعدتك على مدار الساعة عبر نظام
                التذاكر
              </p>
              <button className="bg-white text-teal-600 px-12 py-4 rounded-2xl font-bold hover:bg-teal-50 transition-all shadow-lg active:scale-95 flex items-center gap-2 mx-auto">
                فتح تذكرة دعم الآن
>>>>>>> develop
              </button>
            </div>
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </>
  );
}
