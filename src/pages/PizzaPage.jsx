import React from "react";
import { pizzaCategoryBar, pizzaItems } from "../data/pizzaData";

const PizzaPage = ({
  onAddToCart,
  onOpenCart,
  onBackHome,
  searchQuery = "",
}) => {
  const filteredPizzas = pizzaItems.filter((pizza) =>
    pizza.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddAndOpen = (pizza) => {
    onAddToCart(pizza);
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const handleTopStripClick = (item) => {
    if (item === "Pizza") return;
    if (onBackHome) {
      onBackHome(item.toUpperCase());
    }
  };

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* 1. Horizontal Category Bar */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {pizzaCategoryBar.map((item) => {
            const isPizza = item === "Pizza";
            return (
              <button
                key={item}
                onClick={() => handleTopStripClick(item)}
                className={`text-xs sm:text-[13px] tracking-wide whitespace-nowrap transition cursor-pointer ${
                  isPizza
                    ? "text-[#C8102E] font-semibold"
                    : "text-[#3B3530] hover:text-[#C8102E]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Breadcrumb Strip */}
      <div className="bg-[#FAF7F0] border-b border-[#F0EAE0] px-4 sm:px-8 py-2.5">
        <div className="max-w-[1400px] mx-auto flex items-center gap-2 text-xs text-[#5C534A]">
          <button
            onClick={() => onBackHome && onBackHome("ALL")}
            className="hover:text-[#C8102E] cursor-pointer"
            aria-label="Home"
          >
            <i className="fa-solid fa-house text-[11px]"></i>
          </button>
          <span>&gt;</span>
          <span className="text-[#26201B] font-medium">Pizza</span>
        </div>
      </div>

      {/* 3. Three-Column Hero Banner: Left Cheese Pull | Center Pizza Delicacy | Right Steaming Slice */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DE]">
        {/* Left Image */}
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[420px] overflow-hidden bg-black">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"
            alt="Melted cheese pull pizza"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Center Editorial Copy */}
        <div className="lg:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 sm:px-10 py-10">
          <h1 className="font-serif-luxury italic text-4xl sm:text-5xl font-bold text-[#111111] leading-tight">
            Pizza <br /> Delicacy
          </h1>

          <p className="text-xs sm:text-[13px] text-[#222222] font-medium leading-relaxed mt-5 max-w-xs">
            We have crafted a secret recipie for our pizza category which is
            the ultimate depiction of us and our culture. Just like our
            country&apos;s hospitality, our pizza also comes with a massive
            filling.
          </p>

          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#111111] mt-6">
            PAKISTAN&apos;S FAVOURITE
          </p>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[420px] overflow-hidden bg-black">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85"
            alt="Freshly baked pizza slice"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4. PIZZA Product Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-3xl font-semibold tracking-[0.25em] uppercase text-[#111111] mb-12">
          PIZZA
        </h2>

        {filteredPizzas.length === 0 ? (
          <p className="text-center text-sm text-gray-500 py-8">
            No pizza matches &ldquo;{searchQuery}&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredPizzas.map((pizza) => (
              <div key={pizza.id} className="flex flex-col items-center text-center">
                <div className="w-full h-56 sm:h-60 bg-[#F4F5F7] overflow-hidden flex items-center justify-center">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="text-sm sm:text-[15px] font-bold text-[#141414] mt-4">
                  {pizza.name}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-[#141414] mt-1.5">
                  PKR {pizza.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>

                <button
                  onClick={() => handleAddAndOpen(pizza)}
                  className="mt-3.5 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-7 py-2.5 rounded-full shadow-xs transition cursor-pointer"
                >
                  ADD TO BASKET
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default PizzaPage;