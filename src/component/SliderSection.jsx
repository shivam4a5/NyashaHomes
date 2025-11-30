import React, { useState, useEffect } from 'react';

const homeDecorItems = [
  {
    title: "Ceramic Vases",
    description: "Elegant handcrafted vases for your beautiful flowers",
    image: "https://media.istockphoto.com/id/1056364438/photo/a-bouquet-of-mimosa-flowers-in-a-white-ceramic-vase-on-a-gray-table-selective-focus.jpg?s=612x612&w=0&k=20&c=AzRZJJ6QTWveHiCJmP-i0vN8Lc85Vjo_Ra4gTMcM14I="
  },
  {
    title: "Wall Art",
    description: "Stunning artwork to transform your walls",
    image: "https://img.freepik.com/premium-photo/interior-design-retro-living-room-with-stylish-vintage-armchair-shelf-house-plants-cacti-decoration-carpet-two-frames-white-wall-botany-home-decor_431307-2637.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    title: "Cushions",
    description: "Plush cushions for ultimate comfort and style",
    image: "https://media.istockphoto.com/id/1283345855/photo/cozy-colorful-pillows-on-bed.jpg?s=612x612&w=0&k=20&c=3tnBg8WRZw0PAM99uwjOHHHWulOhcr-PG8mPeVE-NRQ="
  },
  {
    title: "Planters",
    description: "Beautiful planters for your green companions",
    image: "https://media.istockphoto.com/id/1401702743/photo/3d-illustration-of-houseplant-potted-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=v81_OT9i1b7Q61UQF8OOJKcru_T3VK8Jb4zLCWI-qoI="
  },
  {
    title: "Table Lamps",
    description: "Elegant lighting to set the perfect mood",
    image: "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRhYmxlJTIwbGFtcHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    title: "Curtains",
    description: "Luxurious curtains for privacy and style",
    image: "https://media.istockphoto.com/id/1175653784/photo/beautiful-living-room-interior.jpg?s=612x612&w=0&k=20&c=92k6dQ38dA5sz8aOpo6FkoNZY7iCeknPpda4Md3eVOk="
  },
];

function SliderSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  // Responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 576) setItemsToShow(1);
      else if (window.innerWidth < 991) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % homeDecorItems.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? homeDecorItems.length - 1 : prev - 1));

  // Get items for carousel effect
  const getVisibleItems = () => {
    const visibleItems = [];
    const half = Math.floor(itemsToShow / 2);

    for (let i = -half; i <= half; i++) {
      let index = (activeIndex + i + homeDecorItems.length) % homeDecorItems.length;
      visibleItems.push({ ...homeDecorItems[index], position: i });
    }

    return visibleItems;
  };

  const getTransform = (position) => {
    if (position === 0) return "scale-110 z-40 translate-y-0";
    if (Math.abs(position) === 1) return "scale-90 z-30 -translate-y-2 opacity-90";
    return "scale-75 z-20 -translate-y-4 opacity-60";
  };

  return (
    <section className="py-20" style={{ backgroundColor: '#FEF7D9' }}>
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-12 px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-4" style={{ color: '#6D1B1B' }}>
          Discover Home Decor Styles
        </h2>
        <p className="text-gray-600 text-lg">
          Explore unique home decor pieces to elevate your living space with elegance and style.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative max-w-6xl mx-auto px-4">
        <button
          onClick={prevSlide}
          className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition z-50"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition z-50"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="flex justify-center items-center space-x-6 overflow-hidden">
          {getVisibleItems().map((item, idx) => (
            <div
              key={idx}
              className={`flex-shrink-0 w-52 md:w-64 lg:w-72 transition-transform duration-700 ease-in-out ${getTransform(
                item.position
              )}`}
            >
              <div className="relative w-full h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-200 hover:shadow-2xl transition-all">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 text-white text-center rounded-b-2xl">
                  <h3 className="font-bold text-lg">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="max-w-2xl mx-auto mt-12 px-4 text-center">
        <h3 className="text-2xl font-semibold mb-2" style={{ color: '#6D1B1B' }}>
          {homeDecorItems[activeIndex].title}
        </h3>
        <p className="text-gray-600 text-lg">{homeDecorItems[activeIndex].description}</p>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-8 space-x-2">
        {homeDecorItems.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'bg-gray-900 w-6' : 'bg-gray-300 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default SliderSection;
