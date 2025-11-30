import React from 'react';

function Marqueesection() {
  return (
    <div className="bg-[#6C1A1A] overflow-hidden py-4 relative">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#6C1A1A] to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#6C1A1A] to-transparent z-10"></div>
      
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="flex items-center mx-6">
            {/* Main content */}
            <span className="text-white text-sm font-semibold">
              Premium Home Decor
            </span>
            
            {/* Offer Stickers */}
            <div className="flex items-center mx-4 gap-3">
              {/* Hot Offer Sticker */}
              <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold animate-pulse border border-yellow-300">
                🔥 HOT DEAL
              </span>
              
              {/* Sale Sticker */}
              <span className="bg-yellow-400 text-[#6C1A1A] text-xs px-3 py-1 rounded-lg font-bold transform -rotate-1 border border-white">
                ⭐ 50% OFF
              </span>
              
              {/* Free Shipping Sticker */}
              <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold border border-white">
                🚚 FREE SHIPPING
              </span>
              
              {/* New Sticker */}
              <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-lg font-bold transform rotate-1">
                ✨ NEW ITEMS
              </span>
            </div>
            
            {/* Closing text */}
            <span className="text-yellow-200 text-sm italic">
              Shop Now!
            </span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default Marqueesection;