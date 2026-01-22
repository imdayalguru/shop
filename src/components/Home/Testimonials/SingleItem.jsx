import React from "react";
import Image from "next/image";
import { FiStar } from "react-icons/fi";

const Stars = ({ count = 5 }) => {
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: count }).map((_, i) => (
        <FiStar key={i} size={16} className="fill-current" />
      ))}
    </div>
  );
};

const SingleItem = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] px-8 py-8">
      {/* stars */}
      <Stars count={5} />

      {/* review */}
      <p className="mt-5 text-[15px] leading-7 text-slate-600">
        {testimonial.review}
      </p>

      {/* author */}
      <div className="mt-7 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-sm">
          <Image
            src={testimonial.authorImg}
            alt={testimonial.authorName}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h4 className="text-[15px] font-semibold text-slate-900">
            {testimonial.authorName}
          </h4>
          <p className="text-[13px] text-slate-500">{testimonial.authorRole}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
