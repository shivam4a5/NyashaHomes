import React, { useState } from "react";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  // Updated menu items for Home Decor
  const menuItems = ["FURNITURE", "DECOR", "LIGHTING", "ACCESSORIES"];

  return (
    <>
      {/* TOP INFO BAR */}
      <div className="bg-[#2f5a56] text-white py-2 text-xs sm:text-sm font-semibold text-center">
        30 Days Free Returns | Free Shipping Worldwide | Lifetime Warranty
      </div>

      {/* MAIN NAVBAR */}
      <header className="w-full py-3 bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4">

          {/* LEFT - SEARCH + MENU BUTTON */}
          <div className="flex items-center w-1/3">
            {/* MOBILE MENU BUTTON */}
            <button
              className="text-3xl md:hidden mr-3"
              onClick={() => setOpenMenu(true)}
            >
              <FiMenu />
            </button>

            {/* DESKTOP SEARCH */}
            <div className="hidden md:flex items-center w-full max-w-[260px] relative">
              <input
                type="text"
                placeholder="SEARCH..."
                className="w-full border-b border-gray-400 pb-1 outline-none text-gray-700 text-sm"
              />
              <FiSearch className="text-gray-600 absolute right-0 text-lg" />
            </div>
          </div>

          {/* LOGO */}
          <div className="flex justify-center w-1/3">
            <img
              src="https://res.cloudinary.com/derbcuq9f/image/upload/v1764425070/1764422144629_atnimj.jpg"
              className="w-28 sm:w-36"
              alt="Logo"
            />
          </div>

          {/* RIGHT ICONS DESKTOP */}
          <div className="flex items-center justify-end w-1/3">
            <div className="hidden md:flex items-center space-x-6 text-2xl text-[#0D1B4C]">
              <FiUser className="cursor-pointer hover:text-[#7A1F1F]" />
              <FiHeart className="cursor-pointer hover:text-[#7A1F1F]" />
              <FiShoppingBag className="cursor-pointer hover:text-[#7A1F1F]" />
            </div>
          </div>
        </div>
      </header>

      {/* DESKTOP MENU */}
      <nav className="w-full border-t border-gray-200 py-3 hidden md:flex justify-center space-x-10 text-[15px] font-medium text-gray-800">
        {menuItems.map((item) => (
          <a
            key={item}
            className="cursor-pointer hover:text-[#7A1F1F] flex items-center"
          >
            {item} <FiChevronDown className="text-[10px] ml-1" />
          </a>
        ))}
      </nav>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed inset-0 bg-white z-50 p-6 transition-transform duration-300 md:hidden
        ${openMenu ? "translate-x-0" : "-translate-x-full"} `}
      >
        {/* CLOSE BUTTON */}
        <div className="flex justify-between items-center mb-6">
          <button className="text-4xl" onClick={() => setOpenMenu(false)}>
            <FiX />
          </button>
        </div>

        {/* MOBILE SEARCH */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="SEARCH..."
            className="w-full border-b border-gray-400 pb-2 outline-none text-base"
          />
          <FiSearch className="text-gray-700 absolute right-0 top-2 text-xl" />
        </div>

        {/* MENU LINKS */}
        <ul className="space-y-6 text-lg font-medium text-[#0D1B4C]">
          {menuItems.map((item) => (
            <li key={item} className="border-b pb-2">
              {item}
            </li>
          ))}
        </ul>

        {/* ICONS */}
        <div className="flex justify-center mt-8 space-x-10 text-4xl text-[#0D1B4C]">
          <FiUser />
          <FiHeart />
          <FiShoppingBag />
        </div>
      </div>
    </>
  );
}

export default Navbar;
