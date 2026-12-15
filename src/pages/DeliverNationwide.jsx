import React, { useState } from "react";

const nationwideTopCategories = [
  "Bread",
  "Cakes",
  "Snack",
  "Pizza",
  "Biscuit",
  "Pastry",
  "Donut",
  "Salad",
  "Sandwich",
  "Burger",
  "Nimko",
  "Puff",
  "Gifting",
  "Kanas Ketchup",
  "Packed Item",
];

const nationwideHeroAssets = {
  leftImage:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85",
  rightImage:
    "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85",
  fallbackNationwide:
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
};

const nationwideFeaturedThree = [
  {
    id: 10101,
    name: "Royal Assorted Tin Pack (850g)",
    price: 2890,
    tag: "BISCUITS",
    image:
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10102,
    name: "Almond Khatai Fancy Box (850g)",
    price: 2720,
    tag: "KHATAI",
    image:
      "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10103,
    name: "Classic Cake Rusk Pack",
    price: 750,
    tag: "PACKED",
    image:
      "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80",
  },
];

const moreNationwideList = [
  {
    id: 10201,
    name: "Fruit Cake Rusk Tin",
    price: 1250,
    tag: "PACKED",
    image:
      "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10202,
    name: "Puff Pastry Box (1 Kg)",
    price: 3000,
    tag: "PACKED",
    image:
      "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10203,
    name: "Almond Macaroon Box (400g)",
    price: 1280,
    tag: "BISCUITS",
    image:
      "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10204,
    name: "Coconut Cookies Pack (200g)",
    price: 720,
    tag: "BISCUITS",
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10205,
    name: "Bread Stick Box (Each)",
    price: 360,
    tag: "PACKED",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10206,
    name: "Almond Khatai Box (12 Pcs)",
    price: 1100,
    tag: "KHATAI",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = nationwideHeroAssets.fallbackNationwide;
};

const DeliverNationwide = ({
  onSelectCategoryPage,
  onAddToCart,
  onOpenCart,
  onBackHome,
  searchQuery = "",
}) => {
  const [selectedTag, setSelectedTag] = useState("ALL");

  const handleAddAndOpen = (item) => {
    onAddToCart({
      ...item,
      category: "DELIVER NATIONWIDE",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const allItems = [...nationwideFeaturedThree, ...moreNationwideList];

  const filteredItems = allItems.filter((item) => {
    const matchesSearch = !q || item.name.toLowerCase().includes(q);
    const matchesTag = selectedTag === "ALL" || item.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* Top Category Strip */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {nationwideTopCategories.map((item) => {
            const isActive = item === "Packed Item";
            return (
              <button
                key={item}
                onClick={() => onSelectCategoryPage && onSelectCategoryPage(item)}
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

      {/* Breadcrumb: Home > Deliver Nationwide */}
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
          <span className="text-[#26201B] font-medium">Deliver Nationwide</span>
        </div>
      </div>

      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={nationwideHeroAssets.leftImage}
            alt="Nationwide Parcel Dispatch"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 sm:px-10 py-10">
          <h1 className="font-serif-luxury italic text-4xl sm:text-5xl font-bold text-[#111111] leading-tight">
            Deliver <br /> Nationwide
          </h1>
          <p className="text-xs sm:text-[13px] text-[#222222] font-medium leading-relaxed mt-5 max-w-xs">
            Packed biscuits, khatai boxes, and tea-time treats shipped across Pakistan to your doorstep.
          </p>
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#111111] mt-6">
            PAN-PAKISTAN DISPATCH
          </p>
        </div>

        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={nationwideHeroAssets.rightImage}
            alt="Packed Bakery Boxes Ready for Shipping"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Featured 3 Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.25em] uppercase text-[#111111] mb-10">
          DELIVER NATIONWIDE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {nationwideFeaturedThree.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full h-60 sm:h-64 bg-[#F7F8FA] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="text-sm font-bold text-[#141414] mt-3.5">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1">
                {formatPkr(item.price)}
              </p>
              <button
                onClick={() => handleAddAndOpen(item)}
                className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 transition cursor-pointer"
              >
                ADD TO BASKET
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* All Nationwide Items with Filter */}
      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8 border-t border-[#EFECE6]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.2em] uppercase text-[#111111]">
              ALL NATIONWIDE PACKS ({filteredItems.length})
            </h2>

            <div className="flex flex-wrap gap-2">
              {["ALL", "BISCUITS", "KHATAI", "PACKED"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`text-[11px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full transition cursor-pointer ${
                    selectedTag === tag
                      ? "bg-[#C8102E] text-white"
                      : "bg-white text-[#2C2623] border border-[#E5DFD5] hover:border-[#C8102E]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 flex flex-col items-center text-center border border-[#EFECE6]"
              >
                <div className="w-full h-52 bg-[#F7F8FA] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={handleImageFallback}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="text-sm font-bold text-[#141414] mt-3.5">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1">
                  {formatPkr(item.price)}
                </p>
                <button
                  onClick={() => handleAddAndOpen(item)}
                  className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 transition cursor-pointer"
                >
                  ADD TO BASKET
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeliverNationwide;