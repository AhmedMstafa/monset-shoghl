'use client';

import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const termsSections = dictionary.termsPage.sections.map((section, idx) => ({
  id: idx + 1,
  ...section,
}));

export default function TermsPage() {
  const t = dictionary.termsPage;

=======

const termsSections = [
  {
    id: 1,
    content: `باستخدامك لمنصة شغل، فأنت تقر بموافقتك الكاملة على شروط الاستخدام المذكورة هنا. تعمل المنصة كوسيط تقني يربط بين أصحاب المشاريع والمستقلين، وهي تلتزم بتوفير أفضل المعايير التقنية لحماية بياناتك، مع التأكيد على أنك مسؤول مسؤولية كاملة عن دقة المعلومات التي تضيفها في ملفك الشخصي وعن سرية بيانات دخولك.`,
    bullets: [
      'يلتزم المستخدم بتقديم معلومات حقيقية ومحدثة عن هويته وخبراته المهنية.',
      'يُمنع منعاً باتاً إنشاء أكثر من حساب لنفس الشخص أو الكيان التجاري.',
      'يحق للمنصة تجميد الحسابات التي يشتبه في قيامها بنشاطات مشبوهة أو مخالفة للآداب العامة.',
    ],
  },
  {
    id: 2,
    content: `نحن في "شغل" نولي أهمية قصوى للأمان المالي. يلتزم أصحاب المشاريع بدفع ميزانية المشروع للمنصة (نظام الضمان) قبل البدء، ولا يتم تحويل هذه الأموال للمستقل إلا بعد تسليم العمل المتفق عليه واعتماده من قبل صاحب المشروع.`,
    bullets: [
      'يُحظر تماماً الاتفاق على الدفع أو تحويل الأموال خارج القنوات الرسمية للمنصة.',
      'تقتطع المنصة نسبة عمولة ثابتة مقابل توفير بيئة العمل والحماية القانونية والتقنية.',
      'في حال إلغاء المشروع، تخضع عملية استرداد المبالغ لسياسة الاسترجاع الخاصة بالمنصة والتحقق من نسبة الإنجاز.',
    ],
  },
  {
    id: 3,
    content: `تلتزم بعدم استخدام المنصة لأي غرض غير مشروع أو مخالف لهذه الشروط. يُحظر عليك نشر أي محتوى مسيء أو مضلل أو ينتهك حقوق الملكية الفكرية للآخرين. في حال نشوب نزاع بين الطرفين، يتم اللجوء لنظام التحكيم الداخلي في المنصة كخطوة أولى وإلزامية.`,
    bullets: [
      'تعتمد المنصة سجل الرسائل والملفات المرفقة داخل الموقع كمرجع وحيد لفض النزاعات.',
      'جميع الحقوق الفكرية للمنتج النهائي تنتقل لصاحب المشروع فور دفع كامل القيمة المتفق عليها.',
      'يحق للمنصة تعديل هذه الشروط في أي وقت، ويعتبر استمرارك في استخدام الموقع قبولاً لهذه التعديلات.',
    ],
  },
];

export default function TermsPage() {
>>>>>>> develop
  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 py-10">
          <h1 className="text-3xl font-black text-gray-800 text-right mb-10 tracking-tight">
<<<<<<< HEAD
            {t.pageTitle}
=======
            شروط الاستخدام
>>>>>>> develop
          </h1>

          <div className="space-y-12">
            {termsSections.map((section) => (
              <div key={section.id} className="border-r-4 border-teal-600 pr-6">
                <p className="text-gray-700 text-sm leading-loose text-right mb-6 font-medium">
                  {section.content}
                </p>
                {section.bullets.length > 0 && (
                  <ul className="space-y-4">
                    {section.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex flex-row-reverse items-start gap-3 justify-end"
                      >
                        <span className="text-gray-500 text-sm leading-relaxed text-right">
                          {bullet}
                        </span>
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal-600 flex-shrink-0" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200">
            <p className="text-gray-400 text-xs text-center">
<<<<<<< HEAD
              {t.updatedAt}
=======
              آخر تحديث لهذه الشروط: 15 مايو 2026
>>>>>>> develop
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
