"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const CustomSelect = ({ options = [], onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(options?.[0] || null);
  const wrapRef = useRef(null);

  // close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const onDown = (e) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target)) setIsOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isOpen]);

  const pick = (opt) => {
    setSelected(opt);
    setIsOpen(false);
    if (typeof onChange === "function") onChange(opt);
  };

  return (
    <div ref={wrapRef} className="relative">
      {/* trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="h-full min-w-[190px] px-4 py-2.5 bg-white text-sm text-gray-800 flex items-center justify-between gap-3"
      >
        <span className="truncate">{selected?.label || "Select"}</span>
        <FiChevronDown
          size={16}
          className={`shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* menu */}
      <div
        className={`absolute left-0 top-full mt-2 w-[220px] rounded-xl border border-gray-200 bg-white shadow-xl z-[99999] overflow-hidden transition-all duration-150 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <ul className="max-h-[280px] overflow-auto py-1">
          {options.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                onClick={() => pick(opt)}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${
                  selected?.value === opt.value
                    ? "text-blue-600 font-semibold"
                    : "text-gray-800"
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CustomSelect;
