import React from "react";

function OfferBanner() {
  const categories = [
    {
      title: "Wall Decor",
      img: "https://images.unsplash.com/photo-1634120830231-4d9dabb67e2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2FsbCUyMGRlY29yfGVufDB8fDB8fHww",
      size: "row-span-2",
    },
    {
      title: "Flower Vase",
      img: "https://img.freepik.com/premium-photo/vase-with-lavender-flowers-it-sits-shelf-with-vase-lavender_410516-93130.jpg",
      size: "",
    },
    {
      title: "Home Essentials",
      img: "https://img.freepik.com/free-photo/eco-friendly-cleaning-products-set-basket-with-soaps-brushes_23-2148818497.jpg?semt=ais_hybrid&w=740&q=80",
      size: "",
    },
    {
      title: "Sofa Collection",
      img: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg",
      size: "col-span-2",
    },
  ];

  return (
    <div className="w-full py-2 bg-white">
      <div className="max-w-[1300px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-6 md:grid-cols-3 auto-rows-[220px] md:auto-rows-[260px]">

        {categories.map((item, i) => (
          <div
            key={i}
            className={`relative bg-white rounded-xl shadow-md overflow-hidden ${item.size} group`}
          >
            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60 flex flex-col justify-end p-5">
              <h3 className="text-white text-xl font-semibold mb-3 drop-shadow-lg">
                {item.title}
              </h3>

              <button className="px-6 py-2 bg-[#7A1F1F] text-white rounded-full text-sm font-semibold hover:bg-[#5e1818] w-fit transition">
                SHOP NOW
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default OfferBanner;
