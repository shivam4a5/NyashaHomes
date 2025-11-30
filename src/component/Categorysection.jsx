import React from "react";

const categories = [
  { name: "Pots & Planters", img: "https://img.freepik.com/premium-photo/black-velvet-alocasia-png-mockup-striped-ceramic-pot_53876-1019507.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "Showpieces", img: "https://xtore.in/wp-content/uploads/2023/05/61Y5X0ilEPL.jpg" },
  { name: "Containers", img: "https://img.freepik.com/free-photo/product-branding-packaging_23-2150965856.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "Wall Decor", img: "https://m.media-amazon.com/images/I/610y-48kvBL._AC_UF894,1000_QL80_.jpg" },
  { name: "Artificial Flowers", img: "https://i.etsystatic.com/56598636/r/il/b1e512/6550803994/il_fullxfull.6550803994_rdy4.jpg" },
  { name: "Cushion Covers", img: "https://media.istockphoto.com/id/182354999/photo/red-orange-and-white-throw-pillows-on-a-white-background.jpg?s=612x612&w=0&k=20&c=n9OVajUQ5c2I4Hkbhte9LRJxTNR5MTSYGLPrznXqvrE=" },
  { name: "Wall Hanging", img: "https://media.istockphoto.com/id/1400226274/photo/hello-sunshine-emboridered-wall-embroidery.jpg?s=612x612&w=0&k=20&c=Zq0oOhDvh9Poxtyp-MCrRnTZP4nI1UwrR7EQ8uyNPIA=" },
  { name: "Platter", img: "https://media.istockphoto.com/id/1312663211/photo/stack-of-ceramic-dishware-on-white-background.jpg?s=612x612&w=0&k=20&c=3PFthfikTkgTndwit3lhW4Flf_dXBxZSMGxTHbw8JHg=" },
  { name: "Baskets", img: "https://media.istockphoto.com/id/1318146116/photo/wooden-chopping-boards-in-a-white-bucket-with-other-objects-next-to-it.jpg?s=612x612&w=0&k=20&c=Eo6g-DH__YZrPKdlbj-4yrL9wrYdRq5m6jchADj2Yac=" },
  { name: "Furnitures", img: "https://media.istockphoto.com/id/1022879002/photo/yellow-armchair-and-coffee-table-with-a-cup-and-plant-on-a-herringbone-parquet-in-a-living.jpg?s=612x612&w=0&k=20&c=rLCjyi_LswKpONdd9qtkH7kd3U-qnENjxly6DnBO7EU=" },
  { name: "Rugs & Carpets", img: "https://images.unsplash.com/photo-1534889156217-d643df14f14a?fm=jpg&q=60&w=3000" },
  { name: "Curtains", img: "https://i.pinimg.com/736x/49/43/44/4943440c0e088b8ced3dfdafc07e4475.jpg" },
];

function CategorySection() {
  return (
    <div className="w-full bg-[#fef7d9] py-12">
      <div className="max-w-[1500px] mx-auto px-4">
     
        {/* Header Section - Fixed Size */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#101828] tracking-wide uppercase mb-3">
            Shop by Category
          </h2>
          <p className="text-base text-[#6B1A1A] italic mb-4">
            Explore unique styles crafted for your beautiful home
          </p>
          <div className="w-20 h-1 bg-[#6B1A1A] mx-auto rounded-full"></div>
        </div>

        {/* Categories Grid - Fixed Card Size */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative cursor-pointer transform transition-all duration-300 hover:-translate-y-1"
            >
              
              {/* Card Container - Fixed Small Size */}
              <div className="w-full aspect-square bg-white p-2 flex items-center justify-center shadow-md border border-[#6B1A1A]/30 group-hover:shadow-lg group-hover:border-[#8B2A2A] transition-all duration-300 rounded-lg overflow-hidden">
                <img 
                  src={category.img} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              </div>

              {/* Category Name - Fixed Text Size */}
              <p className="mt-3 text-center text-xs md:text-sm font-semibold text-[#6B1A1A] group-hover:text-[#8B2A2A] transition-colors duration-300 px-1">
                {category.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default CategorySection;