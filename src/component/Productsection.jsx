import React, { useState, useEffect } from 'react';
import { FiHeart, FiShoppingCart, FiChevronLeft, FiChevronRight, FiStar, FiShare2 } from 'react-icons/fi';

// Sample product data
const products = [
  {
    id: 1,
    name:"Wall Decor",
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    rating: 4.5,
    reviews: 128,
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/FEBRUARY/1/WtUk5TkW_5a8aa83671d84313bcdd0d8c787b337c.jpg",
    colors: ["#6B1A1A", "#2C1810", "#8B4513", "#36454F"],
    isWishlisted: false,
    isNew: true,
    tags: ["Bestseller", "Premium"]
  },
  {
    id: 2,
    name: "Maroon Velvet Cushion",
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    rating: 4.2,
    reviews: 89,
    image: "https://sadyaska.store/cdn/shop/files/Leaf-Maroon.png?v=1692389482&width=2048",
    colors: ["#6B1A1A", "#8B0000", "#A52A2A", "#800020"],
    isWishlisted: true,
    isNew: false,
    tags: ["Soft", "Luxury"]
  },
  {
    id: 3,
    name: "Premium Rugs",
    price: 1899,
    originalPrice: 2299,
    discount: 17,
    rating: 4.7,
    reviews: 156,
    image: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/A82228s5.jpg?im=Resize,width=750",
    colors: ["#6B1A1A", "#8B4513", "#D2691E", "#A0522D"],
    isWishlisted: false,
    isNew: true,
    tags: ["Set of 4", "Handmade"]
  },
  {
    id: 4,
    name: "Designer Showpieces",
    price: 3499,
    originalPrice: 4299,
    discount: 19,
    rating: 4.4,
    reviews: 203,
    image: "https://www.jiomart.com/images/product/original/rvwwzym3ok/blissful-decor-presents-metal-elephant-trunk-up-showpiece-decorative-items-figurine-for-home-office-table-living-room-decorfor-set-of-3-product-images-orvwwzym3ok-p597706838-0-202301191633.jpg?im=Resize=(1000,1000)",
    colors: ["#6B1A1A", "#2F4F4F", "#696969", "#8B4513"],
    isWishlisted: false,
    isNew: false,
    tags: ["Elegant", "Unique"]
  },
  {
    id: 5,
    name: "Premium Plant Stand",
    price: 1999,
    originalPrice: 2499,
    discount: 20,
    rating: 4.6,
    reviews: 167,
    image: "https://m.media-amazon.com/images/I/61bZJ0Hz9VL._AC_UF1000,1000_QL80_.jpg",
    colors: ["#6B1A1A", "#2C1810", "#36454F", "#8B4513"],
    isWishlisted: true,
    isNew: true,
    tags: ["Wooden", "Modern"]
  },
  {
    id: 6,
    name: "Artistic Flower Vase",
    price: 2799,
    originalPrice: 3299,
    discount: 15,
    rating: 4.3,
    reviews: 94,
    image: "https://img.kwcdn.com/product/fancy/82e322ea-e8c7-4183-b2f8-66b3babbc486.jpg?imageView2/2/w/500/q/60/format/webp",
    colors: ["#6B1A1A", "#8B0000", "#2F4F4F", "#800020"],
    isWishlisted: false,
    isNew: false,
    tags: ["Ceramic", "Hand-painted"]
  },
  {
    id: 7,
    name: "Modern Coffee Table",
    price: 4599,
    originalPrice: 5499,
    discount: 16,
    rating: 4.8,
    reviews: 234,
    image: "https://media.istockphoto.com/id/1161176490/photo/set-of-retro-wooden-coffee-table-on-white-background-included-clipping-path.jpg?s=612x612&w=0&k=20&c=L3rB1u5syuTwS9e0QoOqeou0AZwhNyLpU2nxxhYKRX0=",
    colors: ["#6B1A1A", "#2C1810", "#8B4513", "#36454F"],
    isWishlisted: false,
    isNew: true,
    tags: ["Modern", "Durable"]
  },
  {
    id: 8,
    name: "Decorative Wall Mirror",
    price: 3299,
    originalPrice: 3899,
    discount: 15,
    rating: 4.5,
    reviews: 178,
    image: "https://www.creatorhandicrafts.com/cdn/shop/files/WhatsApp-Image-2021-11-28-at-9.19.10-PM-1.jpg?v=1734461109",
    colors: ["#6B1A1A", "#2F4F4F", "#696969", "#8B4513"],
    isWishlisted: false,
    isNew: false,
    tags: ["Vintage", "Gold Frame"]
  }
];

function ProductSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wishlist, setWishlist] = useState(products.map(p => p.isWishlisted));
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Responsive products per page
  const getProductsPerPage = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 4;
  };

  const [productsPerPage, setProductsPerPage] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      setProductsPerPage(getProductsPerPage());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, productsPerPage]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + 1 >= products.length - productsPerPage + 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? products.length - productsPerPage : prevIndex - 1
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const newWishlist = [...prev];
      newWishlist[productId - 1] = !newWishlist[productId - 1];
      return newWishlist;
    });
  };

  const visibleProducts = products.slice(currentIndex, currentIndex + productsPerPage);

  return (
    <div className="w-full bg-gradient-to-b from-white to-gray-50 py-12 lg:py-16">
      {/* Main Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#6B1A1A] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Premium Collection
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Curated Home Decor
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            Discover handpicked pieces that transform your space into a sanctuary of style and comfort
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6B1A1A] to-[#8B2A2A] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Slider Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Navigation Arrows - Hidden on mobile */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute -left-4 lg:-left-6 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 text-[#6B1A1A] p-3 rounded-full shadow-lg hover:bg-[#6B1A1A] hover:text-white transition-all duration-300 z-10 hover:scale-110"
          >
            <FiChevronLeft size={20} />
          </button>
          
          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute -right-4 lg:-right-6 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 text-[#6B1A1A] p-3 rounded-full shadow-lg hover:bg-[#6B1A1A] hover:text-white transition-all duration-300 z-10 hover:scale-110"
          >
            <FiChevronRight size={20} />
          </button>

          {/* Products Grid */}
          <div className="mx-2">
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6`}>
              {visibleProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 group hover:-translate-y-2"
                >
                  {/* Product Image Container */}
                  <div className="relative overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      {/* Discount Badge */}
                      <div className="bg-[#6B1A1A] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        {product.discount}% OFF
                      </div>
                      
                      {/* New Badge */}
                      {product.isNew && (
                        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          NEW
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className={`p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 transform hover:scale-110 ${
                          wishlist[product.id - 1]
                            ? 'bg-[#6B1A1A] text-white'
                            : 'bg-white/90 text-gray-600 hover:bg-[#6B1A1A] hover:text-white'
                        }`}
                      >
                        <FiHeart size={16} />
                      </button>

                      {/* Share Button */}
                      <button className="p-2 rounded-full bg-white/90 text-gray-600 shadow-lg backdrop-blur-sm hover:bg-[#6B1A1A] hover:text-white transition-all duration-300 transform hover:scale-110">
                        <FiShare2 size={16} />
                      </button>
                    </div>

                    {/* Quick View Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="bg-white text-[#6B1A1A] px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-[#6B1A1A] hover:text-white">
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 sm:p-5">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-2">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Product Name */}
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-[#6B1A1A] transition-colors duration-300">
                      {product.name}
                    </h3>

                    {/* Rating and Reviews */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              size={14}
                              className={`${
                                i < Math.floor(product.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600 ml-2">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Color Options */}
                    <div className="flex items-center mb-4">
                      <span className="text-xs text-gray-600 mr-2">Colors:</span>
                      <div className="flex space-x-1">
                        {product.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 rounded-full border border-gray-300 shadow-sm hover:scale-110 transition-transform duration-200"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-[#6B1A1A]">
                          ₹{product.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      </div>
                      
                      {/* Add to Cart Button */}
                      <button className="bg-[#6B1A1A] text-white p-2.5 rounded-xl font-semibold hover:bg-[#8B2A2A] transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-md hover:shadow-lg">
                        <FiShoppingCart size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="flex sm:hidden justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(products.length / productsPerPage) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * productsPerPage)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index * productsPerPage
                    ? 'bg-[#6B1A1A] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Desktop Slider Dots */}
          <div className="hidden sm:flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(products.length / productsPerPage) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * productsPerPage)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index * productsPerPage
                    ? 'bg-[#6B1A1A] w-6'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-white border-2 border-[#6B1A1A] text-[#6B1A1A] px-8 py-3 rounded-xl font-semibold hover:bg-[#6B1A1A] hover:text-white transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md">
            Explore All Products
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductSection;