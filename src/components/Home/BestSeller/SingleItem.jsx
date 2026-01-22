import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiEye, FiShoppingCart, FiHeart } from "react-icons/fi";

const SingleItem = ({ item }) => {
  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-lg bg-[#F6F7FB] min-h-[403px]">
        {/* top info */}
        <div className="text-center px-4 py-7.5">
          {/* rating */}
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <div className="flex items-center gap-1 text-yellow-500 text-sm">
              ★ ★ ★ ★ ★
            </div>
            <p className="text-custom-sm">({item.reviews})</p>
          </div>

          <h3 className="font-medium text-dark hover:text-blue mb-1.5">
            <Link href="/shop-details">{item.title}</Link>
          </h3>

          <span className="flex items-center justify-center gap-2 font-medium text-lg">
            <span className="text-dark">${item.discountedPrice}</span>
            <span className="text-dark-4 line-through">${item.price}</span>
          </span>
        </div>

        {/* image */}
        <div className="flex justify-center items-center">
          <Image
            src={item.imgs.previews[0]}
            alt={item.title}
            width={280}
            height={280}
          />
        </div>

        {/* hover actions */}
        <div className="absolute left-0 bottom-0 translate-x-full w-full flex flex-col gap-2 p-5.5 duration-300 group-hover:translate-x-0">
          <button
            className="w-9 h-9 flex items-center justify-center rounded-md bg-white shadow hover:bg-blue hover:text-white transition"
            title="Quick View"
          >
            <FiEye size={16} />
          </button>

          <button
            className="w-9 h-9 flex items-center justify-center rounded-md bg-white shadow hover:bg-blue hover:text-white transition"
            title="Add to Cart"
          >
            <FiShoppingCart size={16} />
          </button>

          <button
            className="w-9 h-9 flex items-center justify-center rounded-md bg-white shadow hover:bg-blue hover:text-white transition"
            title="Add to Wishlist"
          >
            <FiHeart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
