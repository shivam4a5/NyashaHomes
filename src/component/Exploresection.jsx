import React from 'react';

function Exploresection() {
  const spaces = [
    
    
    
    {
      title: "Decorative Chair",
      description: "Plush cushions in various designs",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400"
    },
    
    {
      title: "Artifical Plants",
      description: "Handcrafted pots for your plants",
      image: "https://i.pinimg.com/474x/24/cf/db/24cfdbebd3c2c8e1e7f61796de28ed69.jpg"
    },
    {
      title: "Area Rugs",
      description: "Soft carpets to define your spaces",
      image: "https://images.unsplash.com/photo-1534889156217-d643df14f14a?q=80&w=1400"
    },
    {
      title: "Mirrros",
      description: "Decorative mirrors to enhance space",
      image: "https://media.istockphoto.com/id/1036092668/photo/big-ficus-plant-a-vibrant-orange-armchair-and-a-round-mirror-in-a-gray-living-room-interior.jpg?s=612x612&w=0&k=20&c=qk5wm2vtNKLYDLiJMUwcXkswU-haw_DjNFGYuX324Ys="
    },
    
    
  ];

  return (
    <div className="w-full bg-white p-10">
      {/* Section Title */}
      <h2 className="text-center text-4xl font-semibold mb-8">Home Decor Collection</h2>

      {/* Spaces Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {spaces.map((space, index) => (
          <div 
            key={index}
            className="relative h-[460px] rounded-2xl overflow-hidden cursor-pointer group"
          >
            {/* Background Image with Hover Effect */}
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-400 group-hover:scale-105"
              style={{ backgroundImage: `url(${space.image})` }}
            ></div>
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/60 z-10"></div>

            {/* Text Content */}
            <div className="absolute left-5 bottom-5 z-20 text-white">
              <h3 className="text-2xl font-semibold [text-shadow:_0_2px_4px_rgb(0_0_0_/_60%)]">
                {space.title}
              </h3>
              <p className="mt-1.5 text-base opacity-95 [text-shadow:_0_2px_4px_rgb(0_0_0_/_60%)]">
                {space.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Exploresection;