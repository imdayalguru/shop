"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { useCallback, useRef } from "react";
import "swiper/css";

import { FiChevronLeft, FiChevronRight, FiUsers } from "react-icons/fi";
import testimonialsData from "./testimonialsData";
import SingleItem from "./SingleItem";

const Testimonials = () => {
  const sliderRef = useRef(null);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  return (
    <section className=" py-14">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <span className="w-7 h-7 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center">
                <FiUsers className="text-blue-600" />
              </span>
              Testimonials
            </div>

            <h2 className="mt-2 text-3xl font-semibold text-slate-900">
              User Feedbacks
            </h2>
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous"
              className="w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 transition"
            >
              <FiChevronLeft size={20} className="text-slate-700" />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next"
              className="w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 transition"
            >
              <FiChevronRight size={20} className="text-slate-700" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          ref={sliderRef}
          slidesPerView={3}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            900: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {testimonialsData.map((item) => (
            <SwiperSlide key={item.id}>
              <SingleItem testimonial={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
