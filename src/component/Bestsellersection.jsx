import React from "react";

const bestSellers = [
  {
    title: "Prayer Essentials",
    img: "https://ii1.pepperfry.com/assets/d86eb7d9-9005-4e7d-a06b-1d1f9de2bdd1.jpg",
    options: "700+ Options | Starting at Just Rs..."
  },
  {
    title: "Clocks",
    img: "https://ii1.pepperfry.com/assets/0e3e1c8b-5325-4702-a2e1-1faa95ea49aa.jpg",
    options: "2000+ Options | Starting at Just Rs..."
  },
  {
    title: "Mirrors",
    img: "https://ii1.pepperfry.com/assets/fa8abe88-3356-4476-800b-de7be3dd8e51.jpg",
    options: "700+ Options | Starting at Just Rs..."
  },
  {
    title: "Wall Art & Paintings",
    img: "https://ii1.pepperfry.com/assets/453aba16-2e4f-4a32-8ea6-df94c25594eb.jpg",
    options: "700+ Options | Starting at Just Rs..."
  },
  {
    title: "Showpieces",
    img: "https://ii1.pepperfry.com/assets/93778d7b-bc0c-4812-9c4b-21e7e077201b.jpg",
    options: "400+ Options | Starting at Just Rs..."
  }
];

function Bestsellersection() {
  return (
   <div className="w-full max-w-[1500px] mx-auto py-5">

      
      {/* Heading */}
      <h2 className="text-center text-2xl font-semibold text-gray-800 mb-8">
        Shop Best Sellers
      </h2>

      {/* Desktop Grid & Mobile Scroll */}
      <div className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 
        gap-6 px-4 
        overflow-x-auto md:overflow-visible 
        flex md:grid 
        md:flex-none
      ">
        {bestSellers.map((item, index) => (
          <div
            key={index}
            className="
              min-w-[65%] sm:min-w-[40%] md:min-w-0 
              bg-white cursor-pointer
            "
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover "
            />

            <div className="mt-2">
              <h3 className="text-gray-800 font-medium">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.options}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Bestsellersection;
