import React from 'react';
import Head from 'next/head';

function Review() {
  const reviews = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      avatar: "https://i.pravatar.cc/100?img=12",
      text: "Absolutely love the ceramic vases! Perfect size and the craftsmanship is exceptional. They've transformed my living room.",
      date: "Aug 10 25",
      rating: 5
    },
    {
      name: "Michael Chen",
      location: "Los Angeles, USA",
      avatar: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1hbGUlMjBwcm9maWxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000",
      text: "The wall art collection is stunning! The colors are vibrant and the quality is premium. Excellent addition to my home office.",
      date: "Sep 05 25",
      rating: 5
    },
    {
      name: "Priya Sharma",
      location: "Delhi, India",
      avatar: "https://i.pravatar.cc/100?img=33",
      text: "Beautiful cushion covers with premium fabric. They're comfortable and the designs match perfectly with my sofa.",
      date: "Sep 15 25",
      rating: 5
    },
    {
      name: "David Wilson",
      location: "Sydney, Australia",
      avatar: "https://i.pravatar.cc/100?img=44",
      text: "The wooden furniture pieces are exceptional! Great quality and the delivery was faster than expected. Highly recommended!",
      date: "Sep 20 25",
      rating: 5
    }
  ];

  const StarRating = ({ rating }) => {
    return (
      <div className="flex text-[#D4AF37] text-lg">
        {"⭐".repeat(rating)}
      </div>
    );
  };

  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
      </Head>

      <section className="bg-white py-5 px-4 md:py-16 md:px-6 font-['Poppins']">
        <div className="max-w-6xl mx-auto text-center">

          {/* Small Heading */}
          <h4 className="text-[#2D5653] text-sm md:text-base font-semibold tracking-wider mb-2 uppercase">
            CUSTOMER REVIEWS
          </h4>

          {/* Main Heading */}
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12" style={{ color: "#2D5653" }}>
            Home Decor Feedback
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden border border-[#2D5653]/20"
              >
                {/* Quote Icon */}
                <div className="text-4xl text-[#2D5653] opacity-20 absolute top-4 right-4">
                  ❝
                </div>
                
                {/* Avatar + Name */}
                <div className="flex items-start mb-4">
                  <img 
                    src={review.avatar} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full border-2 border-[#2D5653] mr-3 flex-shrink-0"
                  />
                  <div className="text-left">
                    <h3 className="text-base font-semibold text-[#2D5653] mb-1">
                      {review.name}
                    </h3>
                    <p className="text-sm text-[#2D5653] opacity-80">
                      {review.location}
                    </p>
                  </div>
                </div>
                
                {/* Review Text */}
                <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-3">
                  {review.text}
                </p>
                
                {/* Rating + Date */}
                <div className="flex justify-between items-center">
                  <StarRating rating={review.rating} />
                  <div className="text-xs text-white bg-[#2D5653] px-3 py-1 rounded-lg">
                    {review.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx global>{`
        body {
          font-family: 'Poppins', sans-serif;
          margin: 0;
          background-color: #fff !important;
        }
        
        /* Mobile Scroll */
        @media (max-width: 768px) {
          .grid {
            display: flex !important;
            overflow-x: auto !important;
            gap: 16px !important;
            padding-bottom: 16px !important;
            scrollbar-width: thin !important;
            -webkit-overflow-scrolling: touch !important;
          }
          
          .grid > * {
            flex: 0 0 auto !important;
            width: 280px !important;
          }
          
          .grid::-webkit-scrollbar {
            height: 6px !important;
          }
          
          .grid::-webkit-scrollbar-thumb {
            background: #2D5653 !important;
            border-radius: 3px !important;
          }
          
          .grid::-webkit-scrollbar-track {
            background: #f1f1f1 !important;
            border-radius: 3px !important;
          }
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}

export default Review;
