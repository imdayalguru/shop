"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import { FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";

// যদি তুমি modal/context ব্যবহার করো, না থাকলে এই লাইনটা remove করো
// import { useModalContext } from "@/context/ModalContext";

const ProductItem = ({ item }) => {
  // const { openModal } = useModalContext(); // context থাকলে enable করো

  const handleQuickViewUpdate = () => {
    console.log("Quick view:", item?.title);
  };

  const handleAddToCart = () => {
    console.log("Add to cart:", item?.title);
  };

  const handleItemToWishList = () => {
    console.log("Wishlist:", item?.title);
  };

  const handleProductDetails = () => {
    console.log("Details:", item?.title);
  };

  const rating = 5; // demo fixed
  const reviews = item?.reviews ?? 0;

  return (
    <div className="group">
      {/* image box */}
      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-[#F6F7FB] min-h-[270px] mb-4">
        <Image
          src={item?.imgs?.previews?.[0]}
          alt={item?.title || "Product"}
          width={250}
          height={250}
          className="object-contain"
        />

        {/* hover actions */}
        <div className="absolute left-0 bottom-0 translate-y-full w-full flex items-center justify-center gap-2.5 pb-5 transition duration-200 group-hover:translate-y-0">
          <button
            onClick={() => {
              // openModal?.(); // context থাকলে enable করো
              handleQuickViewUpdate();
            }}
            aria-label="Quick view"
            className="flex items-center justify-center w-9 h-9 rounded-[6px] shadow bg-white text-gray-900 hover:text-blue-600 transition"
          >
            <FiEye size={16} />
          </button>

          <button
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 font-medium text-sm py-[7px] px-5 rounded-[6px] bg-blue-600 text-white transition hover:bg-blue-700"
          >
            <FiShoppingCart size={16} />
            Add to cart
          </button>

          <button
            onClick={handleItemToWishList}
            aria-label="Add to wishlist"
            className="flex items-center justify-center w-9 h-9 rounded-[6px] shadow bg-white text-gray-900 hover:text-blue-600 transition"
          >
            <FiHeart size={16} />
          </button>
        </div>
      </div>

      {/* rating */}
      <div className="flex items-center gap-2.5 mb-2">
        <div className="flex items-center gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <span key={i} className="text-yellow-500 text-sm leading-none">
              ★
            </span>
          ))}
        </div>
        <p className="text-sm text-gray-700">({reviews})</p>
      </div>

      {/* title */}
      <h3
        className="font-medium text-gray-900 transition hover:text-blue-600 mb-1.5"
        onClick={handleProductDetails}
      >
        <Link href="/shop-details">{item?.title}</Link>
      </h3>

      {/* price */}
      <span className="flex items-center gap-2 font-medium text-lg">
        <span className="text-gray-900">${item?.discountedPrice}</span>
        <span className="text-gray-400 line-through text-base">
          ${item?.price}
        </span>
      </span>
    </div>
  );
};

export default ProductItem;
