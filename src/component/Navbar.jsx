import React, { useState } from "react";
import { 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronDown
} from "react-icons/fi";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
     
      <div className="bg-gradient-to-r from-[#4B0F0F] to-[#7A1F1F] text-white py-2 text-sm font-semibold text-center">
        30 Days Free Returns | Free Shipping Worldwide | Lifetime Warranty
      </div>

      
      <header className="w-full py-4 bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4">
         
          <div className="flex items-center justify-start w-1/3">
           
            <div className="hidden md:flex items-center w-full max-w-[280px] relative">
              <input
                type="text"
                placeholder="SEARCH..."
                className="w-full border-b border-gray-400 pb-1 outline-none text-gray-700"
              />
              <FiSearch className="text-gray-600 absolute right-0 text-lg" />
            </div>

           
            <button
              className="text-2xl md:hidden"
              onClick={() => setOpenMenu(true)}
            >
              <FiMenu />
            </button>
          </div>

         
          <div className="flex items-center justify-center w-1/3">
            <img
              src="https://res.cloudinary.com/derbcuq9f/image/upload/v1764425070/1764422144629_atnimj.jpg"
              className="w-40 mx-auto"
              alt="Logo"
            />
          </div>

          
          <div className="flex items-center justify-end w-1/3">
            <div className="hidden md:flex items-center space-x-6 text-2xl text-[#0D1B4C]">
              <FiUser className="cursor-pointer hover:text-[#7A1F1F]" />
              <FiHeart className="cursor-pointer hover:text-[#7A1F1F]" />
              <FiShoppingBag className="cursor-pointer hover:text-[#7A1F1F]" />
            </div>
          </div>
        </div>
      </header>

     
      <nav className="w-full border-t border-gray-200 py-3 hidden md:flex justify-center space-x-12 text-[15px] font-medium text-gray-800">
        {["ENGAGEMENT RINGS", "WEDDING BANDS", "JEWELRY", "EDUCATION"].map(
          (item) => (
            <a key={item} className="cursor-pointer hover:text-[#7A1F1F] flex items-center">
              {item} <FiChevronDown className="text-[10px] ml-1" />
            </a>
          )
        )}
      </nav>

    
      <div
        className={`fixed inset-0 bg-white z-50 p-6 transform transition-transform duration-300 md:hidden ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#0D1B4C]">
            Shree <span className="text-[#7A1F1F]">Harikrushna</span>
          </h2>
          <button className="text-3xl" onClick={() => setOpenMenu(false)}>
            <FiX />
          </button>
        </div>

        
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="SEARCH..."
            className="w-full border-b border-gray-400 pb-2 outline-none"
          />
          <FiSearch className="text-gray-700 absolute right-0 top-1 text-lg" />
        </div>

       
        <ul className="space-y-6 text-lg font-medium text-[#0D1B4C]">
          {["ENGAGEMENT RINGS", "WEDDING BANDS", "JEWELRY", "EDUCATION"].map(
            (item) => (
              <li key={item} className="border-b pb-2">
                {item}
              </li>
            )
          )}
        </ul>

        
        <div className="flex justify-center mt-6 space-x-8 text-3xl text-[#0D1B4C]">
          <FiUser />
          <FiHeart />
          <FiShoppingBag />
        </div>
      </div>
    </>
  );
}

export default Navbar;