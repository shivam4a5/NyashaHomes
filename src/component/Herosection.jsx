import React, { useState, useEffect } from "react";

function HeroSection() {
  
  const desktopImages = [
    "https://img.developmentbucket.com/userfiles/media/d_daimond/default/nyasahhome2.png",
    "https://res.cloudinary.com/derbcuq9f/image/upload/v1764566208/Modern_Home_interior_2_fkxih6.jpg",
    "https://res.cloudinary.com/derbcuq9f/image/upload/v1764566366/Modern_Home_interior_3_mbwtii.jpg",
    
  ];

  const mobileImages = [
    "https://templates.simplified.co/thumb/249bc92c-f0a4-4164-ae28-3d5b62be0777.jpg",
    "https://homeessentials.in/cdn/shop/files/Hero_Banner_Mobile_View.png?v=1764077125",
    "https://img.freepik.com/premium-photo/furniture-sale-instagram-post-social-media-template_776674-1090808.jpg?semt=ais_hybrid&w=740&q=80",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === desktopImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); 

    return () => clearInterval(interval);
  }, [desktopImages.length]); 

  
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === desktopImages.length - 1 ? 0 : currentIndex + 1);
  };

  const goToPrev = () => {
    setCurrentIndex(currentIndex === 0 ? desktopImages.length - 1 : currentIndex - 1);
  };

  return (
    <div className="relative w-full overflow-hidden">
     
      <div className="hidden md:block relative h-[70vh]">
        {desktopImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
              currentIndex === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              className="w-full h-full object-cover"
              src={img}
              alt={`Hero Desktop Banner ${idx + 1}`}
            />
          </div>
        ))}
      </div>

    
      <div className="block md:hidden relative h-[50vh]">
        {mobileImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
              currentIndex === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              className="w-full h-full object-cover"
              src={img}
              alt={`Hero Mobile Banner ${idx + 1}`}
            />
          </div>
        ))}
      </div>

      
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-all z-20"
      >
        <i className="fas fa-chevron-left w-4 h-4"></i>
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-all z-20"
      >
        <i className="fas fa-chevron-right w-4 h-4"></i>
      </button>

     
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {desktopImages.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full transition-all ${
              currentIndex === idx ? "bg-amber-500 scale-125" : "bg-white/70 hover:bg-white"
            }`}
            onClick={() => goToSlide(idx)}
          ></button>
        ))}
      </div>

      
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm z-20">
        {currentIndex + 1} / {desktopImages.length}
      </div>
    </div>
  );
}

export default HeroSection;