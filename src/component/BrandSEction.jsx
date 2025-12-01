import React from "react";

function BrandSection() {
  const brands = [
    {
      name: "IKEA",
      logo: "https://www.ikea.com/global/assets/logos/brand/ikea.svg"
    },
    {
      name: "HomeGoods",
      logo: "https://www.homegoods.com/img/header/homegoods-logo.svg"
    },
    {
      name: "West Elm",
      logo: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66acab97c2c8f067ecc0c252/application/pictures/free-logo/resize-w:1280/bkvdmNinx-West-Elm-Project-Homecoming.png?dpr=1"
    },
    {
      name: "CasaDecor",
      logo: "https://www.casadecor.co.in/cdn/shop/files/CASA_LOGO_FINAL_1.webp?v=1741598784&width=180"
    },
    {
      name: "Pepperfry",
      logo: "https://ii1.pepperfry.com/assets/w38-pf-logo-desktop.svg"
    },
  ];

  return (
    <div className="w-full bg-white py-8 md:py-12">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: "#2D5653" }}>
          Trusted by Top Home Decor Brands
        </h2>
        <p className="max-w-2xl mx-auto" style={{ color: "#2D5653" }}>
          Partnering with the finest brands to bring quality to your home
        </p>
      </div>

      {/* Scrolling Brands Container */}
      <div className="relative overflow-hidden">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-[#2D5653]/10 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-[#2D5653]/10 to-transparent z-10"></div>
        
        {/* Scrolling Brands */}
        <div className="flex animate-scroll gap-12 md:gap-16 py-4">
          
          {/* First Set */}
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-8 md:h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                title={brand.name}
              />
            </div>
          ))}
          
          {/* Duplicate Set */}
          {brands.map((brand, index) => (
            <div
              key={`dup-${index}`}
              className="flex-shrink-0 flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-8 md:h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                title={brand.name}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 2));
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

export default BrandSection;
