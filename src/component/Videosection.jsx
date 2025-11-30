import React from 'react';

function Videosection() {
  const videos = [
    {
      id: 1,
      src: "https://www.youtube.com/embed/eRndCCXkAIw?autoplay=1&mute=1&loop=1&playlist=eRndCCXkAIw",
      
    },
    {
      id: 2,
      src: "https://www.youtube.com/embed/TaXzyaEBoHA?autoplay=1&mute=1&loop=1&playlist=TaXzyaEBoHA",
      
    },
    {
      id: 3,
      src: "https://www.youtube.com/embed/l_pF8pgvqDw?autoplay=1&mute=1&loop=1&playlist=l_pF8pgvqDw",
     
    },
    {
      id: 4,
      src: "https://www.youtube.com/embed/e9lxOu0oTqI?autoplay=1&mute=1&loop=1&playlist=e9lxOu0oTqI",
      
    },
    {
      id: 6,
      src: "https://www.youtube.com/embed/Tk5ZhIDH9Ww?autoplay=1&mute=1&loop=1&playlist=Tk5ZhIDH9Ww",
      
    }
  ];

  return (
    <div className="w-full bg-white py-0">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Desktop View - Increased Width & Centered */}
        <div className="hidden md:block">
          <div className="flex justify-center items-center gap-6 py-3">
            {videos.map((video) => (
              <div 
                key={video.id}
                className="w-80 aspect-[9/16] overflow-hidden relative rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <iframe
                  src={video.src}
                  frameBorder="0"
                  allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-none"
                  title={`Video ${video.id}`}
                />
                <div className="absolute bottom-0 left-0 right-0 py-3 px-4 bg-gradient-to-t from-black/90 to-transparent text-white text-base font-semibold">
                  {video.caption}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View - Horizontal scrolling with larger cards */}
        <div className="md:hidden">
          <div className="flex justify-center gap-6 overflow-x-auto snap-x snap-mandatory py-6 scrollbar-thin scrollbar-thumb-[#bda0c8] px-4">
            {videos.map((video) => (
              <div 
                key={video.id}
                className="flex-none w-80 aspect-[9/16] overflow-hidden relative snap-start rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300"
              >
                <iframe
                  src={video.src}
                  frameBorder="0"
                  allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-none"
                  title={`Video ${video.id}`}
                />
                <div className="absolute bottom-0 left-0 right-0 py-3 px-4 bg-gradient-to-t from-black/90 to-transparent text-white text-base font-semibold">
                  {video.caption}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Videosection;