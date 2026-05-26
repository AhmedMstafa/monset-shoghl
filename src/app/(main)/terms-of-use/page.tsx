'use client';

import Breadcrumb from '@/components/breadcrumb';
import dictionary from '@/dictionaries/ar.json';

const termsSections = dictionary.termsPage.sections.map((section, idx) => ({
  id: idx + 1,
  ...section,
}));

export default function TermsPage() {
  const t = dictionary.termsPage;

  return (
    <>
      <Breadcrumb />
      <div className="min-h-screen bg-[#f7f7f7] pb-20">
        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 py-10">
          <h1 className="text-3xl font-black text-gray-800 text-right mb-10 tracking-tight">
            {t.pageTitle}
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
              {t.updatedAt}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
