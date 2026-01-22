"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";

const Dropdown = ({ menuItem }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // outside click close
  useEffect(() => {
    const onDown = (e) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="h-[56px] inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-blue-600"
      >
        <span className="capitalize">{menuItem.title}</span>
        <FiChevronDown
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* menu */}
      <div
        className={`absolute left-0 top-full mt-2 w-[260px] rounded-xl border border-gray-200 bg-white shadow-xl z-[99999] transition-all duration-150 ${
          open
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-1 invisible"
        }`}
      >
        <ul className="py-2">
          {menuItem.submenu?.map((sub) => (
            <li key={sub.id}>
              <Link
                href={sub.path}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-blue-600"
              >
                {sub.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export default Dropdown;
