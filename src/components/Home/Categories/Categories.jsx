"use client";

import React, { useCallback, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { FiGrid, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import data from "./categoryData";
import SingleItem from "./SingleItem";

const Categories = () => {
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
    <section className="overflow-hidden pt-17.5">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 pb-15 border-b border-gray-200">
        {/* header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <span className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-1.5">
              <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                <FiGrid className="text-blue-600" />
              </span>
              Categories
            </span>

            <h2 className="font-semibold text-xl xl:text-2xl text-gray-900">
              Browse by Category
            </h2>
          </div>

          {/* arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition"
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* slider */}
        <Swiper
          ref={sliderRef}
          slidesPerView={6}
          spaceBetween={20}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 4,
            },
            1200: {
              slidesPerView: 6,
            },
          }}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}>
              <SingleItem item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Categories;
