import React from "react";
import Link from "next/link";
import { FiAward } from "react-icons/fi";

import SingleItem from "./SingleItem";
import shopData from "../../Shop/shopData";

const BestSeller = () => {
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        {/* section title */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <span className="flex items-center gap-2.5 font-medium text-dark mb-1.5">
              <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                <FiAward className="text-blue" />
              </span>
              This Month
            </span>

            <h2 className="font-semibold text-xl xl:text-heading-5 text-dark">
              Best Sellers
            </h2>
          </div>
        </div>

        {/* products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7.5">
          {shopData.slice(1, 7).map((item) => (
            <SingleItem item={item} key={item.id} />
          ))}
        </div>

        <div className="text-center mt-12.5">
          <Link
            href="/shop-without-sidebar"
            className="inline-flex font-medium text-custom-sm py-3 px-7 sm:px-12.5 rounded-md border border-gray-3 bg-gray-1 text-dark hover:bg-dark hover:text-white transition"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
