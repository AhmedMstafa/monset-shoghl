'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/breadcrumb';
import dictionary from '@/dictionaries/ar.json';

const faqs = dictionary.faqPage.faqs.map((faq, idx) => ({
  id: idx + 1,
  ...faq,
}));

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const t = dictionary.faqPage;

  return (
    <div className="min-h-screen bg-[#f7f7f7] pb-20">
      <Breadcrumb />

      <div className="max-w-5xl mx-auto px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-800 text-right mb-8">
          {t.pageTitle}
        </h1>

        <div className="space-y-0">
          {t.faqs.map((faq) => (
            <div
              key={faq.question}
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
