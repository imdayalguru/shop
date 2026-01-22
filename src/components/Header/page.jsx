"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import CustomSelect from "./CustomSelect";
import Dropdown from "./Dropdown";
import { menuData } from "./menuData";

import {
  FiSearch,
  FiPhone,
  FiUser,
  FiShoppingCart,
  FiHeart,
  FiClock,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Header = ({ openCartModal, product = [], totalPrice = 0 }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [stickyMenu, setStickyMenu] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);

  const options = useMemo(
    () => [
      { label: "All Categories", value: "0" },
      { label: "Desktop", value: "1" },
      { label: "Laptop", value: "2" },
      { label: "Monitor", value: "3" },
      { label: "Phone", value: "4" },
      { label: "Watch", value: "5" },
      { label: "Mouse", value: "6" },
      { label: "Tablets", value: "7" },
    ],
    [],
  );

  useEffect(() => {
    const onScroll = () => setStickyMenu(window.scrollY >= 70);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navigationOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navigationOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", searchQuery);
  };

  const handleOpenCartModal = () => {
    if (typeof openCartModal === "function") return openCartModal();
    console.log("openCartModal not provided");
  };

  return (
    <header
      className={`fixed left-0 top-0 w-full z-[9999] bg-white transition-all duration-300 ${
        stickyMenu ? "shadow-md" : ""
      }`}
    >
      {/* ===== TOP ROW ===== */}
      <div className="border-b border-gray-200">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 xl:px-0">
          <div className="h-[74px] flex items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center gap-2">
              <Image
                src="/images/logo/logo.svg"
                alt="Logo"
                width={200}
                height={34}
                priority
                className="h-auto w-auto"
              />
            </Link>

            {/* Search */}
            <div className="hidden md:block flex-1 max-w-[520px]">
              <form onSubmit={handleSearch}>
                <div className="flex items-stretch rounded-lg overflow-visible border border-gray-200 bg-white">
                  {/* category */}
                  <div className="shrink-0 border-r border-gray-200">
                    <CustomSelect options={options} />
                  </div>

                  {/* input */}
                  <div className="relative flex-1">
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      type="search"
                      placeholder="I am shopping for..."
                      className="w-full h-full py-2.5 pl-4 pr-10 outline-none text-sm text-gray-900 placeholder:text-gray-400"
                    />
                    <button
                      type="submit"
                      aria-label="Search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                    >
                      <FiSearch size={18} />
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Right */}
            <div className="hidden lg:flex items-center gap-5">
              {/* Support */}
              <div className="flex items-center gap-3 pr-5 border-r border-gray-200">
                <FiPhone size={20} className="text-blue-600" />
                <div className="leading-tight">
                  <span className="block text-[10px] text-gray-500 uppercase">
                    24/7 SUPPORT
                  </span>
                  <p className="text-sm font-semibold text-gray-900">
                    (+965) 7492-3477
                  </p>
                </div>
              </div>

              {/* Account */}
              <Link href="/signin" className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <FiUser size={18} className="text-blue-600" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[10px] text-gray-500 uppercase">
                    ACCOUNT
                  </span>
                  <p className="text-sm font-semibold text-gray-900">Sign In</p>
                </div>
              </Link>

              {/* Cart */}
              <button
                type="button"
                onClick={handleOpenCartModal}
                className="flex items-center gap-3"
              >
                <span className="relative w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <FiShoppingCart size={18} className="text-blue-600" />
                  <span className="absolute -right-1 -top-1 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-semibold">
                    {product.length}
                  </span>
                </span>
                <div className="leading-tight">
                  <span className="block text-[10px] text-gray-500 uppercase">
                    CART
                  </span>
                  <p className="text-sm font-semibold text-gray-900">
                    ${totalPrice}
                  </p>
                </div>
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label="Toggle Menu"
              className="lg:hidden w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center"
              onClick={() => setNavigationOpen((v) => !v)}
            >
              {navigationOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM ROW ===== */}
      <div className="border-b border-gray-200 bg-white overflow-visible">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 xl:px-0">
          <div className="h-[56px] flex items-center justify-between">
            {/* Left menu */}
            <nav className="hidden xl:block overflow-visible">
              <ul className="flex items-center gap-7">
                {menuData.map((menuItem) =>
                  menuItem.submenu ? (
                    <Dropdown key={menuItem.id} menuItem={menuItem} />
                  ) : (
                    <li key={menuItem.id}>
                      <Link
                        href={menuItem.path}
                        className="h-[56px] inline-flex items-center text-sm font-semibold text-gray-900 hover:text-blue-600"
                      >
                        {menuItem.title}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            {/* Right links */}
            <div className="hidden xl:flex items-center gap-6">
              <a
                href="#"
                className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-blue-600"
              >
                <FiClock size={16} />
                Recently Viewed
              </a>

              <Link
                href="/wishlist"
                className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-blue-600"
              >
                <FiHeart size={16} />
                Wishlist
              </Link>
            </div>

            {/* Mobile small */}
            <div className="xl:hidden flex items-center gap-4">
              <Link
                href="/wishlist"
                className="flex items-center gap-2 text-sm font-semibold text-gray-900"
              >
                <FiHeart size={16} />
                Wishlist
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      <div
        className={`lg:hidden fixed inset-0 z-[99999] transition ${
          navigationOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            navigationOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setNavigationOpen(false)}
        />

        <div
          className={`absolute right-0 top-0 h-full w-[320px] max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ${
            navigationOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <span className="font-bold text-gray-900">Menu</span>
            <button
              type="button"
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center"
              onClick={() => setNavigationOpen(false)}
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="p-4 overflow-y-auto h-[calc(100%-64px)]">
            <ul className="flex flex-col gap-2">
              {menuData.map((m) => (
                <li key={m.id} className="border border-gray-200 rounded-lg">
                  <Link
                    href={m.path || "#"}
                    onClick={() => setNavigationOpen(false)}
                    className="px-4 py-3 flex items-center justify-between text-sm font-semibold text-gray-900"
                  >
                    {m.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2">
              <a className="flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-200 text-sm font-semibold">
                <FiClock size={16} />
                Recently Viewed
              </a>
              <Link
                href="/wishlist"
                onClick={() => setNavigationOpen(false)}
                className="flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-200 text-sm font-semibold"
              >
                <FiHeart size={16} />
                Wishlist
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
