import React from "react";
import Image from "next/image";
import Link from "next/link";
import ProductItem from "../../Common/ProductItem";
import shopData from "../../Shop/shopData";
import { FiArrowRight, FiZap } from "react-icons/fi";

const NewArrival = () => {
  return (
    <section className="overflow-hidden pt-15">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        {/* section title */}
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <span className="flex items-center gap-2.5 font-medium text-gray-900 mb-1.5">
              <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                <FiZap className="text-blue-600" />
              </span>
              This Week’s
            </span>

            <h2 className="font-semibold text-xl xl:text-2xl text-gray-900">
              New Arrivals
            </h2>
          </div>

          <Link
            href="/shop-with-sidebar"
            className="inline-flex items-center gap-2 font-medium text-sm py-2.5 px-6 rounded-md border border-gray-200 bg-gray-50 text-gray-900 transition hover:bg-gray-900 hover:text-white hover:border-transparent"
          >
            View All <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7.5 gap-y-9">
          {shopData.map((item) => (
            <ProductItem item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
