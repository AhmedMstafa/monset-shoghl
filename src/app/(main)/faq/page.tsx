'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const faqs = dictionary.faqPage.faqs.map((faq, idx) => ({
  id: idx + 1,
  ...faq,
}));
=======

const faqs = [
  {
    id: 1,
    question: 'نسيت كلمة المرور الخاصة بي، ماذا أفعل؟',
    answer:
      'يمكنك استعادة الوصول لحسابك بسهولة؛ انقر فوق "تسجيل الدخول" ثم "هل نسيت كلمة المرور؟". أدخل بريدك الإلكتروني أو رقم هاتفك المسجل، وسنرسل لك فوراً تعليمات إعادة تعيين كلمة المرور عبر رسالة نصية أو بريد إلكتروني.',
  },
  {
    id: 2,
    question: 'كيف يمكنني توثيق حسابي في منصة شغل؟',
    answer:
      'لضمان أمان التعاملات، يمكنك توثيق حسابك عبر الانتقال إلى إعدادات الحساب، ثم قسم "التوثيق"، ورفع صورة من الهوية الوطنية أو جواز السفر. يتم مراجعة الطلب من قبل فريقنا خلال 24 ساعة.',
  },
  {
    id: 3,
    question: 'ما هو نظام الضمان (Escrow) وكيف يحميني؟',
    answer:
      'نظام الضمان يقوم بحجز مبلغ المشروع بمجرد موافقتك على العرض. يظل المبلغ في حوزة المنصة ولا يتم تحويله للمستقل إلا بعد ضغطك على زر "استلام العمل"، مما يضمن حقك في استرداد ميزانيتك إذا لم يتم تنفيذ العمل.',
  },
  {
    id: 4,
    question: 'كيف يمكنني الحصول على فاتورة لطلبي؟',
    answer:
      'يمكنك الحصول على فاتورة رسمية لجميع تعاملاتك المالية من خلال الدخول إلى "حسابي"، ثم "العمليات المالية"، واختيار المشروع المطلوب والضغط على "تحميل الفاتورة" بصيغة PDF.',
  },
];
>>>>>>> develop

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

<<<<<<< HEAD
  const t = dictionary.faqPage;

=======
>>>>>>> develop
  return (
    <div className="min-h-screen bg-[#f7f7f7] pb-20">
      <Breadcrumb />

      <div className="max-w-5xl mx-auto px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-800 text-right mb-8">
<<<<<<< HEAD
          {t.pageTitle}
        </h1>

        <div className="space-y-0">
          {t.faqs.map((faq) => (
            <div
              key={faq.question}
=======
          الأسئلة الشائعة
        </h1>

        <div className="space-y-0">
          {faqs.map((faq) => (
            <div
              key={faq.id}
>>>>>>> develop
              className="border-b border-gray-200 last:border-b-0"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between py-5 text-right group"
              >
                <span
                  className={`text-xl font-light transition-colors ${
                    openId === faq.id ? 'text-teal-600' : 'text-gray-400'
                  }`}
                >
                  {openId === faq.id ? '—' : '+'}
                </span>
                <span className="text-gray-700 font-medium text-base leading-relaxed pr-4 flex-1 text-right">
                  {faq.question}
                </span>
              </button>

              {openId === faq.id && (
                <div className="pb-6 pr-4">
                  <p className="text-gray-500 text-sm leading-loose text-right">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
