import React, { useState } from "react";

const breadTopCategories = [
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

const breadHeroAssets = {
  heroLoafImage:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
  fallbackBread:
    "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80",
};

const breadFeaturedThree = [
  {
    id: 7101,
    name: "Seeded Brioche Sandwich Bun",
    price: 320,
    tag: "BUNS",
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7102,
    name: "Butter Croissant Half (2 Pcs)",
    price: 420,
    tag: "CROISSANT",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7103,
    name: "Golden Milk Rusk & Toast",
    price: 380,
    tag: "LOAF",
    image:
      "https://images.unsplash.com/photo-1585478259736-3d46785f534b?auto=format&fit=crop&w=800&q=80",
  },
];

const moreBreadsList = [
  {
    id: 7201,
    name: "Classic Sliced White Bread",
    price: 350,
    tag: "LOAF",
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7202,
    name: "Whole Wheat Brown Loaf",
    price: 390,
    tag: "LOAF",
    image:
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7203,
    name: "French Baguette Loaf",
    price: 460,
    tag: "BUNS",
    image:
      "https://images.unsplash.com/photo-1568471173242-461f0a730452?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7204,
    name: "Almond Cream Croissant",
    price: 480,
    tag: "CROISSANT",
    image:
      "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7205,
    name: "Multigrain Sourdough Loaf",
    price: 540,
    tag: "LOAF",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7206,
    name: "Sesame Burger Buns (Pack of 4)",
    price: 360,
    tag: "BUNS",
    image:
      "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = breadHeroAssets.fallbackBread;
};

const Bread = ({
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
      category: "BREAD",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const allBreads = [...breadFeaturedThree, ...moreBreadsList];

  const filteredBreads = allBreads.filter((item) => {
    const matchesSearch = !q || item.name.toLowerCase().includes(q);
    const matchesTag = selectedTag === "ALL" || item.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* Horizontal Category Strip */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {breadTopCategories.map((item) => {
            const isActive = item === "Bread";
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

      {/* Breadcrumb: Home > Bread */}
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
          <span className="text-[#26201B] font-medium">Bread</span>
        </div>
      </div>

      {/* Hero Banner: Left Bread Photo | Right BREADS & CROISSANTS */}
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="md:col-span-6 h-64 sm:h-80 md:h-[380px] overflow-hidden bg-[#EAEAEA]">
          <img
            src={breadHeroAssets.heroLoafImage}
            alt="Freshly Sliced Bread"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-6 bg-white flex items-center justify-center px-6 sm:px-12 py-10">
          <div className="relative inline-flex flex-col items-start select-none">
            <span className="font-serif-luxury italic text-6xl sm:text-7xl font-normal text-[#111111] leading-none self-end -mb-3 mr-2">
              &amp;
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-[#111111] leading-[1.12]">
              BREADS <br /> CROISSANTS
            </h1>
          </div>
        </div>
      </section>

      {/* BREAD (3 Cards) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.25em] uppercase text-[#111111] mb-10">
          BREAD
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {breadFeaturedThree.map((item) => (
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

      {/* ALL BREADS & CROISSANTS */}
      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8 border-t border-[#EFECE6]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.2em] uppercase text-[#111111]">
              ALL BREADS ({filteredBreads.length})
            </h2>

            <div className="flex flex-wrap gap-2">
              {["ALL", "LOAF", "CROISSANT", "BUNS"].map((tag) => (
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
            {filteredBreads.map((item) => (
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

export default Bread;