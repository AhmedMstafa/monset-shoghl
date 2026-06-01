'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import type { Attachment, AdImagesSliderProps } from '@/types/media';

import 'swiper/swiper-bundle.css';

export default function AdImagesSlider({ attachments }: AdImagesSliderProps) {
  if (!attachments || attachments.length === 0) return null;

  return (
    <div className="relative w-full py-10 ad-details-slider group">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1.2}
        centeredSlides={true}
        loop={attachments.length > 2}
        navigation={{
          nextEl: '.custom-swiper-button-next',
          prevEl: '.custom-swiper-button-prev',
        }}
        pagination={{
          clickable: true,
          el: '.custom-swiper-pagination',
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          768: { slidesPerView: 1.8 },
          1024: { slidesPerView: 2.2 },
        }}
        className="h-[420px] static!"
      >
        {attachments.map((img, index) => (
          <SwiperSlide key={img.id || index} className="py-4">
            {({ isActive }) => (
              <div
                className={`relative h-full w-full transition-all duration-700 ease-in-out ${
                  isActive
                    ? 'scale-105 opacity-100 z-10'
                    : 'scale-90 opacity-30 blur-[0.5px]'
                }`}
              >
                <Image
                  src={img.url}
                  alt={`Attachment ${index}`}
                  fill
                  sizes="(max-width: 768px) 85vw, (max-width: 1200px) 60vw, 45vw"
                  className="rounded-[40px] object-cover border-4 border-white shadow-2xl"
                  priority={index === 0}
                />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      <button className="custom-swiper-button-prev absolute left-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-white/90 backdrop-blur-md border border-gray-100 rounded-full flex items-center justify-center text-gray-800 shadow-xl hover:bg-white hover:scale-110 transition-all opacity-0 group-hover:opacity-100 invisible group-hover:visible">
        <ChevronLeft size={22} />
      </button>

      <button className="custom-swiper-button-next absolute right-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-white/90 backdrop-blur-md border border-gray-100 rounded-full flex items-center justify-center text-gray-800 shadow-xl hover:bg-white hover:scale-110 transition-all opacity-0 group-hover:opacity-100 invisible group-hover:visible">
        <ChevronRight size={22} />
      </button>

      <div className="custom-swiper-pagination flex justify-center items-center gap-2 mt-6"></div>

      <style jsx global>{`
        /* إخفاء أي عناصر افتراضية قد تشوه المنظر */
        .ad-details-slider .swiper-button-next,
        .ad-details-slider .swiper-button-prev {
          display: none !important;
        }

        /* تنسيق النقط المخصصة */
        .custom-swiper-pagination .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #e5e7eb;
          opacity: 1;
          margin: 0 !important;
          transition: all 0.4s ease;
          border-radius: 20px;
        }

        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background: #06b6d4 !important; /* اللون السماوي */
          width: 25px;
        }
      `}</style>
    </div>
  );
}
