'use client';

import Link from 'next/link';
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowLeft,
  MessageSquareShare,
  Twitter,
  Linkedin,
  Instagram,
} from 'lucide-react';
import Breadcrumb from '@/components/breadcrumb';
<<<<<<< HEAD
import dictionary from '@/dictionaries/ar.json';

const contactMethods = dictionary.contactUsPage.methods.map((method, idx) => ({
  ...method,
  icon:
    idx === 0 ? (
      <MessageCircle size={28} />
    ) : idx === 1 ? (
      <Mail size={28} />
    ) : (
      <MessageSquareShare size={28} />
    ),
  color:
    idx === 0
      ? 'group-hover:bg-green-600'
      : idx === 1
      ? 'group-hover:bg-teal-600'
      : 'group-hover:bg-blue-600',
  iconColor:
    idx === 0
      ? 'text-green-600'
      : idx === 1
      ? 'text-teal-600'
      : 'text-blue-600',
}));

export default function SimpleContactPage() {
  const t = dictionary.contactUsPage;

=======

const contactMethods = [
  {
    icon: <MessageCircle size={28} />,
    title: 'واتساب (المساعدة الفورية)',
    detail: '+966 500 000 000',
    link: 'https://wa.me/966500000000',
    color: 'group-hover:bg-green-600',
    iconColor: 'text-green-600',
  },
  {
    icon: <Mail size={28} />,
    title: 'البريد الإلكتروني',
    detail: 'support@shogol.com',
    link: 'mailto:support@shogol.com',
    color: 'group-hover:bg-teal-600',
    iconColor: 'text-teal-600',
  },
  {
    icon: <MessageSquareShare size={28} />,
    title: 'دردشة مباشرة',
    detail: 'تحدث مع أحد موظفينا الآن',
    link: '#',
    color: 'group-hover:bg-blue-600',
    iconColor: 'text-blue-600',
  },
];

export default function SimpleContactPage() {
>>>>>>> develop
  return (
    <>
      <Breadcrumb />
      <div
        className="min-h-[calc(100-80px)] bg-[#f7f7f7] flex flex-col items-center justify-center py-20 px-6"
        dir="rtl"
      >
        <div className="max-w-2xl w-full text-center">
          <div className="mb-12">
            <div className="w-20 h-20 bg-white rounded-[2.2rem] shadow-sm flex items-center justify-center mx-auto mb-6 border border-gray-50 group hover:rotate-12 transition-transform duration-500">
              <Phone className="text-teal-600 w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-gray-800 mb-4 tracking-tight">
<<<<<<< HEAD
              {t.pageTitle}
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
              {t.pageDescription}
=======
              خلينا نسمع منك
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
              سواء كان لديك اقتراح، مشكلة، أو ترغب في الانضمام إلينا كشريك، نحن
              هنا للاستماع إليك.
>>>>>>> develop
            </p>
          </div>

          <div className="space-y-4">
            {contactMethods.map((method, i) => (
              <a
                href={method.link}
                key={i}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-teal-900/5 transition-all duration-300 group"
              >
                <ArrowLeft className="w-5 h-5 text-gray-200 group-hover:text-teal-600 group-hover:-translate-x-2 transition-all duration-300" />

                <div className="flex items-center gap-5 text-right">
                  <div className="text-right">
                    <h3 className="text-gray-800 font-bold text-base mb-1 group-hover:text-teal-600 transition-colors">
                      {method.title}
                    </h3>
                    <p
                      className="text-gray-400 text-xs font-medium tracking-wide"
                      dir="ltr"
                    >
                      {method.detail}
                    </p>
                  </div>

                  <div
                    className={`w-16 h-16 rounded-[1.25rem] bg-gray-50 flex items-center justify-center transition-all duration-300 ${method.color} group-hover:scale-110 shadow-sm group-hover:shadow-lg`}
                  >
                    <div
                      className={`${method.iconColor} group-hover:text-white transition-colors duration-300`}
                    >
                      {method.icon}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-8">
            <div className="flex gap-5">
              {[
                { icon: <Twitter size={18} />, link: '#' },
                { icon: <Linkedin size={18} />, link: '#' },
                { icon: <Instagram size={18} />, link: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  className="w-11 h-11 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white hover:border-teal-600 hover:-translate-y-1 transition-all shadow-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <Link
              href="/"
              className="group text-gray-400 hover:text-teal-600 text-sm font-bold flex items-center gap-2 transition-all"
            >
              <ArrowLeft
                size={16}
                className="rotate-180 group-hover:translate-x-1 transition-transform"
              />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
