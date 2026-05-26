'use client';

import {
  Target,
  BarChart,
  Zap,
  CheckCircle2,
  Send,
  Building2,
  User,
  Mail,
  ChevronDown,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const benefits = dictionary.becomePartnerPage.benefits.map((item, idx) => ({
  icon:
    idx === 0 ? (
      <Zap size={28} />
    ) : idx === 1 ? (
      <BarChart size={28} />
    ) : (
      <Target size={28} />
    ),
  ...item,
}));

const t = dictionary.becomePartnerPage;
=======

const benefits = [
  {
    icon: <Zap size={28} />,
    title: 'نمو سريع',
    desc: 'وصول مباشر لأكثر من 500,000 مستخدم نشط في الوطن العربي.',
  },
  {
    icon: <BarChart size={28} />,
    title: 'تحليلات دقيقة',
    desc: 'لوحة تحكم خاصة لمتابعة أداء خدماتك ونسب التحويل بدقة.',
  },
  {
    icon: <Target size={28} />,
    title: 'استهداف ذكي',
    desc: 'عرض خدماتك للفئة المهتمة فعلياً بمجالك المهني والتقني.',
  },
];
>>>>>>> develop

export default function BecomePartnerPage() {
  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        <div className="bg-white border-b border-gray-100 pt-16 pb-24 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <div className="inline-block bg-teal-50 text-teal-700 px-5 py-1.5 rounded-full text-[11px] font-black mb-6 border border-teal-100 tracking-wide uppercase">
<<<<<<< HEAD
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-6 leading-[1.2] tracking-tight">
              {t.titleLine1} <br />
              <span className="text-teal-600">{t.titleLine2}</span>
            </h1>
            <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed mb-10 opacity-90">
              {t.description}
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-[12px] font-bold text-gray-400">
              {t.highlights.map((text, idx) => (
                <div key={idx} className="flex items-center gap-2 group cursor-default">
                  <CheckCircle2
                    size={16}
                    className="text-teal-500 group-hover:scale-110 transition-transform"
                  />
                  {text}
                </div>
              ))}
=======
              برنامج الشراكات الرسمي
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-6 leading-[1.2] tracking-tight">
              لنصنع قصص نجاح <br />
              <span className="text-teal-600">مشتركة ومستدامة</span>
            </h1>
            <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed mb-10 opacity-90">
              انضم إلى شبكة شركاء &quot;شغل&quot; وساهم في تمكين المستقلين
              وأصحاب المشاريع عبر تقديم خدماتك أو تقنياتك لجمهورنا العريض في
              الشرق الأوسط.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-[12px] font-bold text-gray-400">
              <div className="flex items-center gap-2 group cursor-default">
                <CheckCircle2
                  size={16}
                  className="text-teal-500 group-hover:scale-110 transition-transform"
                />{' '}
                توثيق رسمي
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <CheckCircle2
                  size={16}
                  className="text-teal-500 group-hover:scale-110 transition-transform"
                />{' '}
                تكامل تقني متطور
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <CheckCircle2
                  size={16}
                  className="text-teal-500 group-hover:scale-110 transition-transform"
                />{' '}
                دعم تسويقي مكثف
              </div>
>>>>>>> develop
            </div>
          </div>

          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 opacity-40"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm group hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-7 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6">
                  {b.icon}
                </div>
                <h3 className="text-gray-800 font-black mb-4 text-lg">
                  {b.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="text-right space-y-10 py-4">
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-gray-800 tracking-tight">
<<<<<<< HEAD
                  {t.howToStartTitle}
                </h2>
                <p className="text-gray-500 text-sm leading-loose">
                  {t.howToStartDescription}
=======
                  كيف تبدأ الشراكة؟
                </h2>
                <p className="text-gray-500 text-sm leading-loose">
                  نحن نؤمن بالبساطة والفعالية. ثلاث خطوات فقط تفصلك عن بدء
                  تعاوننا الاستراتيجي.
>>>>>>> develop
                </p>
              </div>

              <div className="space-y-8">
<<<<<<< HEAD
                {t.steps.map((step, i) => (
=======
                {[
                  {
                    t: 'قدم طلبك الإلكتروني',
                    d: 'املأ النموذج المقابل بالبيانات الأساسية ونوع الشراكة التي تطمح إليها.',
                  },
                  {
                    t: 'مراجعة الطلب والتدقيق',
                    d: 'يقوم فريقنا بمراجعة طلبك والتأكد من مطابقة معايير جودة المنصة خلال 48 ساعة.',
                  },
                  {
                    t: 'توقيع الاتفاقية والانطلاق',
                    d: 'نحدد معاً نموذج العمل الأنسب ونبدأ فوراً في التكامل والظهور للمستخدمين.',
                  },
                ].map((step, i) => (
>>>>>>> develop
                  <div key={i} className="flex gap-6 flex-row-reverse group">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-teal-600 text-white rounded-2xl flex items-center justify-center font-bold text-sm shadow-lg shadow-teal-900/20 group-hover:scale-110 transition-transform">
                        {i + 1}
                      </div>
<<<<<<< HEAD
                      {i < t.steps.length - 1 && (
=======
                      {i < 2 && (
>>>>>>> develop
                        <div className="w-[2px] h-full bg-teal-100 my-2"></div>
                      )}
                    </div>
                    <div className="pt-1">
                      <h4 className="font-black text-gray-800 text-base mb-2 group-hover:text-teal-600 transition-colors">
<<<<<<< HEAD
                        {step.title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed max-w-sm">
                        {step.description}
=======
                        {step.t}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed max-w-sm">
                        {step.d}
>>>>>>> develop
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-2xl shadow-teal-900/5 relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-teal-50 rounded-full opacity-50 blur-2xl"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-black text-gray-800 mb-2 text-right">
<<<<<<< HEAD
                  {t.formTitle}
                </h3>
                <p className="text-gray-400 text-xs text-right mb-10">
                  {t.formSubtitle}
=======
                  طلب انضمام
                </h3>
                <p className="text-gray-400 text-xs text-right mb-10">
                  يرجى تزويدنا بالمعلومات الصحيحة لسرعة التواصل.
>>>>>>> develop
                </p>

                <form
                  className="space-y-6"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2 text-right">
                      <div className="flex items-center justify-end gap-2 mb-1">
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider">
<<<<<<< HEAD
                          {t.organizationLabel}
=======
                          اسم المؤسسة
>>>>>>> develop
                        </label>
                        <Building2 size={12} className="text-teal-500" />
                      </div>
                      <Input
                        className="h-14 rounded-2xl bg-gray-50 border-gray-50 text-right focus-visible:ring-teal-500 transition-all shadow-inner"
<<<<<<< HEAD
                        placeholder={t.organizationPlaceholder}
=======
                        placeholder="شركة أو مؤسسة..."
>>>>>>> develop
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <div className="flex items-center justify-end gap-2 mb-1">
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider">
<<<<<<< HEAD
                          {t.contactPersonLabel}
=======
                          المسؤول عن التواصل
>>>>>>> develop
                        </label>
                        <User size={12} className="text-teal-500" />
                      </div>
                      <Input
                        className="h-14 rounded-2xl bg-gray-50 border-gray-50 text-right focus-visible:ring-teal-500 transition-all shadow-inner"
<<<<<<< HEAD
                        placeholder={t.contactPersonPlaceholder}
=======
                        placeholder="الاسم الكامل"
>>>>>>> develop
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-right">
                    <div className="flex items-center justify-end gap-2 mb-1">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider">
<<<<<<< HEAD
                        {t.emailLabel}
=======
                        البريد الرسمي
>>>>>>> develop
                      </label>
                      <Mail size={12} className="text-teal-500" />
                    </div>
                    <Input
                      className="h-14 rounded-2xl bg-gray-50 border-gray-50 text-right focus-visible:ring-teal-500 shadow-inner"
<<<<<<< HEAD
                      placeholder={t.emailPlaceholder}
=======
                      placeholder="name@company.com"
>>>>>>> develop
                    />
                  </div>

                  <div className="space-y-2 text-right relative">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider mr-1 mb-1 block">
<<<<<<< HEAD
                      {t.partnershipTypeLabel}
                    </label>
                    <div className="relative group">
                      <select className="w-full h-14 rounded-2xl bg-gray-50 border-none text-sm px-6 text-gray-600 outline-none appearance-none cursor-pointer shadow-inner focus:ring-2 focus:ring-teal-500/20 transition-all">
                        {t.partnershipOptions.map((option, idx) => (
                          <option key={idx}>{option}</option>
                        ))}
=======
                      نوع الشراكة
                    </label>
                    <div className="relative group">
                      <select className="w-full h-14 rounded-2xl bg-gray-50 border-none text-sm px-6 text-gray-600 outline-none appearance-none cursor-pointer shadow-inner focus:ring-2 focus:ring-teal-500/20 transition-all">
                        <option>شراكة تقنية (Integration / API)</option>
                        <option>شراكة تسويقية (Growth)</option>
                        <option>مزود خدمات لوجستية</option>
                        <option>أخرى</option>
>>>>>>> develop
                      </select>
                      <ChevronDown
                        size={18}
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-teal-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-right">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider mr-1 mb-1 block">
<<<<<<< HEAD
                      {t.partnershipDescLabel}
                    </label>
                    <textarea
                      className="w-full h-36 rounded-[1.5rem] bg-gray-50 border-none p-5 text-sm text-right outline-none focus:ring-2 focus:ring-teal-500/20 transition-all shadow-inner resize-none"
                      placeholder={t.partnershipDescPlaceholder}
=======
                      نبذة عن الشراكة
                    </label>
                    <textarea
                      className="w-full h-36 rounded-[1.5rem] bg-gray-50 border-none p-5 text-sm text-right outline-none focus:ring-2 focus:ring-teal-500/20 transition-all shadow-inner resize-none"
                      placeholder="كيف يمكننا التعاون معاً لتحقيق القيمة المضافة؟"
>>>>>>> develop
                    ></textarea>
                  </div>

                  <Button className="w-full h-15 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-black text-base shadow-xl shadow-teal-900/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
<<<<<<< HEAD
                    <span>{t.submitButton}</span>
=======
                    <span>إرسال الطلب الآن</span>
>>>>>>> develop
                    <Send size={18} className="rotate-180" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
