import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaUser } from "react-icons/fa";
import img1 from "./assets/a1.jpg";
import img2 from "./assets/a6.jpg";
import img3 from "./assets/a1.jpg";
import bgImg from "./assets/a4.jpg";
import logo from './assets/logo.png'

const images = [img1, img2, img3];
const types = ["Spicy Burger", "Crispy Burger", "Meat Burger"];

export default function RestaurantTheme() {
  return (
    <div className="bg-black text-white font-sans">
      {/* Header */}
   <header className="flex flex-col md:flex-row justify-between items-center px-6 py-5 shadow-lg">
  {/* Logo Section */}
  <div className="flex items-center gap-5 mb-3 md:mb-0 cursor-pointer transition-transform duration-300 hover:scale-110">
    <img src={logo} alt="Logo" className="h-12 w-auto rounded-full shadow-md" />
    <span className="text-2xl font-extrabold text-white drop-shadow-md select-none">
      BurgerBlast
    </span>
  </div>

  {/* Navigation */}
  <nav className="flex  gap-10 text-white text-xl font-semibold">
    {["Home", "Menu", "About", "Contact"].map((link, idx) => (
      <a
        key={idx}
        href="#"
        className="relative px-2 py-1 hover:text-yellow-300 transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-yellow-300 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
      >
        {link}
      </a>
      
    ))}
    <p><FaUser className="hover:text-yellow-300 m-3"/></p>
  </nav>
</header>


      {/* Hero Section */}
      <section className="relative text-center py-24 px-4 bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm brightness-50 scale-110"
          style={{ backgroundImage: `url(${bgImg})` }}
          aria-hidden="true"
        ></div>

        <div className="relative z-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg p-10 rounded-xl shadow-xl text-white">
          <p className="text-sm uppercase tracking-widest mb-3 text-yellow-400">
            Fresh • Grilled • Tasty
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            The Juiciest Burger Experience
          </h1>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="relative inline-block px-6 py-3 font-bold text-white rounded-full overflow-hidden bg-yellow-500 group">
              <span
                className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-red-500 to-pink-500
                   translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
              ></span>
              <span className="relative z-10">Explore Menu</span>
            </button>

            <button className="relative inline-block px-6 py-3 font-bold text-white rounded-full overflow-hidden bg-yellow-500 group">
              <span
                className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-red-500 to-pink-500
                   translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
              ></span>
              <span className="relative z-10">Order Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Premium Demos Section */}
      <section className="py-16 bg-[#111] text-center px-4">
        <h2 className="text-3xl font-semibold mb-4">Our Featured Options</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button className="flex items-center gap-2 bg-yellow-500 px-6 py-3 rounded-full text-white font-bold overflow-hidden group relative">
            Explore Menu
            <span className="transform translate-x-[-20px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-300">
              ➔
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {types.map((type, idx) => (
            <div
              key={idx}
              className="bg-[#222] p-4 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <img
                src={images[idx]}
                alt={type}
                className="w-full h-48 object-cover mb-3 rounded"
              />
              <p className="text-white font-semibold">{type}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Burgers Section */}
      <section className="py-16 bg-[#111] text-center px-4">
        <h2 className="text-3xl font-semibold mb-6">Signature Burgers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { name: "Classic Cheese Burger", img: img1, price: "$5.99" },
            { name: "Double patty Burger", img: img2, price: "$7.99" },
            { name: "Spicy Jalapeno Burger", img: img3, price: "$6.99" },
          ].map((burger, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={burger.img}
                alt={burger.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-left">
                <h3 className="text-lg font-semibold text-white">
                  {burger.name}
                </h3>
                <span className="text-yellow-400 font-bold">
                  {burger.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#111] text-center px-4">
        <h2 className="text-3xl font-semibold mb-6">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            "Elementor Builder",
            "Contact Form 7",
            "Theme Typography",
            "Clean Code",
            "Google Map",
            "Friendly Support",
            "Easy To Customize",
            "Well Documented",
            "Google Font",
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-[#222] p-6 rounded text-sm cursor-pointer
                   transition-transform transform duration-300 ease-in-out
                   hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(255,255,0,0.7)]
                   hover:-translate-y-1
                   hover:bg-yellow-900/0"
              style={{ animationDelay: `${idx * 100}ms` }}
              // Add fade-in animation class here if you want (optional)
            >
              <div className="mb-2 font-bold">{feature}</div>
              <p className="text-gray-400">
                Sample description for {feature} feature to showcase UI block
                layout.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-[#111] text-xs text-gray-500 px-4">
        <div className="flex justify-center gap-6 text-white text-lg mb-2">
          <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
          <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
          <FaTwitter className="hover:text-yellow-400 cursor-pointer" />
        </div>
        © 2025 BurgerBlast. All rights reserved.
      </footer>
    </div>
  );
}
