import React, { useRef, useEffect } from "react";

function TopSlider() {
  const scrollRef = useRef(null);

  const decorItems = [
    {
      name: "Wall Shelves",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCBctsgmsfQ2V7IaXVbpEJcDnzoR1dbaf0KQ&s",
    },
    {
      name: "Home Temple",
      img: "https://images.woodenstreet.de/image/cache/data/home-temple/itiha-wall-mounted-home-temple-honey-finish/walnut-finish/new-logo/1-810x702.jpg",
    },
    {
      name: "Wall Mirrors",
      img: "https://media.istockphoto.com/id/1324015494/photo/dressing-table-with-elegant-round-mirror-home-staging.jpg?s=612x612&w=0&k=20&c=eARXrtHZ6Sn4aShXuCnm2I0tcIl1lre1UdXBME4VoEo=",
    },
    {
      name: "Wall Clocks",
      img: "https://i.pinimg.com/736x/40/e5/af/40e5af7ec1c5e5019168a6dd8d95b26c.jpg",
    },
    {
      name: "Tableware",
      img: "https://image.made-in-china.com/2f0j00SGvBIbMqShom/High-Quality-Porcelain-Dinner-Plate-Wholesale-Ceramic-Plate-Restaurant-Dining-Table-Contemporary-Porcelain-White-Ribbed-Ceramic-Tableware-Dinner-Set.webp",
    },
    {
      name: "Glasses",
      img: "https://m.media-amazon.com/images/I/81WqurIln6L._AC_UF894,1000_QL80_.jpg",
    },
  ];

  useEffect(() => {
    const container = scrollRef.current;
    let scrollPos = 0;
    const speed = 1;

    const autoSlide = () => {
      scrollPos += speed;
      container.scrollLeft = scrollPos;

      if (scrollPos >= container.scrollWidth / 2) {
        scrollPos = 0;
      }
    };

    const interval = setInterval(autoSlide, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-10">
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-scroll scrollbar-hide whitespace-nowrap px-4 md:overflow-x-hidden"
      >
        {[...decorItems, ...decorItems].map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center min-w-[140px]"
          >
            {/* Outer Circle for double border */}
            <div
              className="rounded-full p-[4px]" // Outer thin border
              style={{
                background: "linear-gradient(135deg, #2F5A56, #A3D2CA)",
              }}
            >
              {/* Inner Circle with shadow */}
              <div
                className="w-28 h-28 rounded-full overflow-hidden border-2 border-white shadow-lg"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <p className="mt-2 text-sm font-medium text-gray-700 text-center">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopSlider;
