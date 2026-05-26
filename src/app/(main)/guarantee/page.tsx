'use client';

import {
  ShieldCheck,
  Lock,
  Scale,
  UserCheck,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const guarantees = dictionary.guaranteePage.items.map((item, idx) => ({
  icon:
    idx === 0 ? (
      <Lock className="w-6 h-6" />
    ) : idx === 1 ? (
      <Scale className="w-6 h-6" />
    ) : idx === 2 ? (
      <UserCheck className="w-6 h-6" />
    ) : (
      <ShieldAlert className="w-6 h-6" />
    ),
  ...item,
}));

export default function RightsGuaranteePage() {
  const t = dictionary.guaranteePage;

=======

const guarantees = [
  {
    icon: <Lock className="w-6 h-6" />,
    title: 'حماية المدفوعات (Escrow)',
    description:
      "عند التعاقد، يتم حجز مبلغ المشروع في نظام 'شغل' المؤمن، ولا يتم تحويله للمشتغل إلا بعد تأكيدك باستلام العمل وفق الشروط.",
  },
  {
    icon: <Scale className="w-6 h-6" />,
    title: 'نظام فض النزاعات',
    description:
      'في حال وجود خلاف، يتدخل فريق الدعم كطرف محايد لمراجعة مسودة العمل والمراسلات والتحكيم بما يضمن حق الطرف المتضرر.',
  },
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: 'هوية موثقة',
    description:
      'نتبع سياسات صارمة في توثيق الحسابات عبر الهوية الرسمية لضمان أن جميع الأطراف في المنصة أشخاص حقيقيون ومسؤولون.',
  },
  {
    icon: <ShieldAlert className="w-6 h-6" />,
    title: 'سياسة الاسترداد',
    description:
      'إذا لم يلتزم المشتغل ببدء العمل أو تنفيذ المتطلبات المتفق عليها، يحق لك المطالبة باسترداد كامل المبلغ إلى رصيدك.',
  },
];

export default function RightsGuaranteePage() {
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
              ضمان حقوقك
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              نحن هنا لنضمن لك تجربة عمل احترافية وآمنة تماماً عبر أنظمة حماية
              متطورة.
>>>>>>> develop
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 -mt-10">
          <div className="bg-gradient-to-l from-teal-600 to-cyan-700 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl shadow-teal-900/10 mb-10 relative overflow-hidden group">
            <div className="relative z-10 lg:w-2/3">
              <div className="bg-white/20 w-fit p-3 rounded-2xl mb-6 backdrop-blur-sm">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
<<<<<<< HEAD
                {t.heroTitle}
              </h2>
              <p className="text-teal-50 text-sm leading-relaxed mb-8 opacity-90">
                {t.heroDescription}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold">
                {t.heroBadges.map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-black/20 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                    <CheckCircle2 className="w-4 h-4 text-teal-300" />
                    <span>{badge}</span>
                  </div>
                ))}
=======
                أمانك المالي والقانوني هو غايتنا الأولى
              </h2>
              <p className="text-teal-50 text-sm leading-relaxed mb-8 opacity-90">
                منصة شغل توفر لك الغطاء القانوني والتقني الذي يضمن وصول كل ذي حق
                إلى حقه دون عناء، من خلال نظام وسيط موثوق.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold">
                <div className="flex items-center gap-2 bg-black/20 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-teal-300" />
                  <span>دفع مؤمن بالكامل</span>
                </div>
                <div className="flex items-center gap-2 bg-black/20 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-teal-300" />
                  <span>تحكيم عادل ومستقل</span>
                </div>
>>>>>>> develop
              </div>
            </div>
            <ShieldCheck className="absolute -left-16 -bottom-16 w-96 h-96 text-white/5 rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guarantees.map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default"
              >
                <div className="bg-teal-50 text-teal-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="text-gray-800 font-black mb-3 text-lg group-hover:text-teal-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-8">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-[2rem] border-2 border-dashed border-amber-100 p-8 flex flex-col md:flex-row-reverse items-center gap-8 shadow-sm">
            <div className="bg-amber-50 p-6 rounded-2xl">
              <ShieldAlert className="w-12 h-12 text-amber-500 animate-pulse" />
            </div>
            <div className="text-right flex-1">
              <h4 className="text-gray-800 font-bold mb-2 text-lg">
<<<<<<< HEAD
                {t.tipTitle}
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t.tipText}
=======
                نصيحة ذهبية لضمان حقك
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                <span className="font-bold text-gray-700 underline decoration-teal-500/30">
                  تذكر دائماً:
                </span>{' '}
                احرص على أن تكون جميع الاتفاقات، التعديلات، وعمليات تسليم
                الملفات داخل صندوق المحادثة الخاص بالمنصة. التواصل خارج المنصة
                يفقدك حقك التلقائي في الحماية والتحكيم المالي.
>>>>>>> develop
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
