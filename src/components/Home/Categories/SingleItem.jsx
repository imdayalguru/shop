import React from "react";
import Image from "next/image";

const SingleItem = ({ item }) => {
  return (
    <a href="#" className="group flex flex-col items-center text-center">
      {/* circle */}
      <div className="w-[130px] h-[130px] rounded-full bg-[#F2F3F8] flex items-center justify-center mb-4 transition group-hover:bg-blue-50">
        <Image
          src={item.img}
          alt={item.title}
          width={82}
          height={62}
          className="object-contain"
        />
      </div>

      {/* title */}
      <h3 className="font-medium text-gray-900 transition group-hover:text-blue-600 relative">
        <span className="relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 group-hover:after:w-full">
          {item.title}
        </span>
      </h3>
    </a>
  );
};

export default SingleItem;
