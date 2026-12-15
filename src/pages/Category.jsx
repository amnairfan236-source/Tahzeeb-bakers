import React from "react";
import { categoryMenuBar, categoryDetails } from "../data/categoriesData";

const Category = ({
  activeCategory = "Pizza",
  onSelectCategoryPage,
  onAddToCart,
  onOpenCart,
  onBackHome,
  searchQuery = "",
}) => {
  const currentData =
    categoryDetails[activeCategory] || categoryDetails["Pizza"];

  const filteredItems = currentData.items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddAndOpen = (item) => {
    onAddToCart({
      ...item,
      category: activeCategory.toUpperCase(),
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  return (
    <div className="bg-white text-[#1E1A17]">
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {categoryMenuBar.map((item) => {
            const isActive = item.toLowerCase() === activeCategory.toLowerCase();
            return (
              <button
                key={item}
                onClick={() => onSelectCategoryPage(item)}
                className={`text-xs sm:text-[13px] tracking-wide whitespace-nowrap transition cursor-pointer ${
                  isActive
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
          <span className="text-[#26201B] font-medium">{activeCategory}</span>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[420px] overflow-hidden bg-black">
          <img
            src={currentData.leftImg}
            alt={activeCategory}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 sm:px-10 py-10">
          <h1 className="font-serif-luxury italic text-4xl sm:text-5xl font-bold text-[#111111] leading-tight">
            {currentData.titleItalic} <br /> {currentData.titleBold}
          </h1>

          <p className="text-xs sm:text-[13px] text-[#222222] font-medium leading-relaxed mt-5 max-w-xs">
            {currentData.description}
          </p>

          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#111111] mt-6">
            {currentData.tagline}
          </p>
        </div>

        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[420px] overflow-hidden bg-black">
          <img
            src={currentData.rightImg}
            alt={activeCategory}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-3xl font-semibold tracking-[0.25em] uppercase text-[#111111] mb-12">
          {activeCategory.toUpperCase()}
        </h2>

        {filteredItems.length === 0 ? (
          <p className="text-center text-sm text-gray-500 py-8">
            No items match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredItems.map((product) => (
              <div
                key={product.id}
                className="flex flex-col items-center text-center"
              >
                <div className="w-full h-56 sm:h-60 bg-[#F4F5F7] overflow-hidden flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="text-sm sm:text-[15px] font-bold text-[#141414] mt-4">
                  {product.name}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-[#141414] mt-1.5">
                  PKR{" "}
                  {product.price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>

                <button
                  onClick={() => handleAddAndOpen(product)}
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

export default Category;