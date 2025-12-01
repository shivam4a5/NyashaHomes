import React from "react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaGithub, 
  FaSkype,
  FaVimeoV,
  FaWhatsapp 
} from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* FOOTER MAIN */}
      <footer className="bg-[#2F5A56] text-white px-[8%] py-14 font-sans relative">

        {/* TOP SECTION */}
        <div className="flex justify-between gap-10 flex-wrap mb-12">

          {/* LEFT ABOUT */}
          <div className="flex-1 min-w-[350px]">
            <h2 className="text-3xl font-bold mb-4">Nyasha Homes</h2>
            <p className="opacity-95 leading-relaxed mb-6">
              Transform your space with elegant décor crafted to bring warmth,
              beauty, and personality into every corner of your home.
            </p>

            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaVimeoV, FaSkype, FaGithub].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 border border-white rounded-full flex items-center justify-center 
                  text-white cursor-pointer hover:bg-white hover:text-[#2F5A56] hover:scale-110 
                  transition-all duration-300 shadow-md"
                >
                  <Icon className="text-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="flex-1 min-w-[350px]">
            <h3 className="text-xl font-semibold mb-4">Sign up for Newsletter</h3>
            <p className="opacity-95 mb-6">
              Join our community and stay updated with exclusive offers, 
              latest décor trends & new arrivals.
            </p>

            <div className="flex bg-white rounded overflow-hidden shadow-md">
              <input
                type="email"
                placeholder="Your Email Address"
                className="flex-1 px-4 py-3 text-gray-800 outline-none"
              />
              <button className="w-14 bg-[#2F5A56] text-white text-2xl hover:bg-[#20403D] transition-colors flex items-center justify-center">
                →
              </button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <hr className="border-white opacity-40 my-10" />

        {/* LINK SECTIONS */}
        <div className="flex justify-between gap-10 flex-wrap">
          
          {/* Our Company */}
          <FooterColumn title="Our Company" links={[
            "Find a Store", "Sample Page", "Service", "Wishlist", "Shop"
          ]} />

          {/* Information */}
          <FooterColumn title="Information" links={[
            "Faq's", "Find a Store", "Grid Portfolio", "Blog", "Store Locator"
          ]} />

          {/* Quick Links */}
          <FooterColumn title="Quick Links" links={[
            "About Us", "Cart", "Checkout", "Coming Soon", "My Account"
          ]} />

          {/* Store Info */}
          <div className="flex-1 min-w-[220px]">
            <h4 className="text-xl font-semibold mb-4">Store Information</h4>
            <div className="flex flex-col gap-2 opacity-95">
              <p>📍 Nyashome, Clement Town Road, Dehradun, Uttarakhand, India</p>
              <p>📞 (+001) 123-456-7890</p>
              <p>📧 support@nyashahomes.com</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center mt-10 opacity-80">
          <p>© 2025 Nyasha Homes. All Rights Reserved.</p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-14 h-14 rounded-full 
        flex items-center justify-center shadow-xl z-50 animate-bounce hover:scale-110 transition-all"
      >
        <FaWhatsapp className="text-3xl" />
      </a>
    </>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="flex-1 min-w-[200px]">
      <h4 className="text-xl font-semibold mb-4">{title}</h4>
      <div className="flex flex-col gap-2">
        {links.map((item, i) => (
          <a
            key={i}
            className="opacity-90 hover:opacity-100 hover:text-white transition duration-300 cursor-pointer"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Footer;
