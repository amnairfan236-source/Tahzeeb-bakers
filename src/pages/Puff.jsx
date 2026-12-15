import React, { useState } from "react";

const puffTopCategories = [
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

const puffHeroAssets = {
  leftImage:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85",
  rightImage:
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85",
  fallbackPuff:
    "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80",
};

const puffFeaturedThree = [
  {
    id: 8101,
    name: "Chicken Tikka Puff Pastry",
    price: 220,
    tag: "SAVORY",
    image:
      "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8102,
    name: "Flaky Cheese & Herb Puff",
    price: 210,
    tag: "SAVORY",
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8103,
    name: "Apple & Cinnamon Sweet Puff",
    price: 240,
    tag: "SWEET",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
  },
];

const morePuffsList = [
  {
    id: 8201,
    name: "Spicy Beef Puff Roll",
    price: 250,
    tag: "SAVORY",
    image:
      "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8202,
    name: "Cream Filled Puff Box (4 Pcs)",
    price: 690,
    tag: "SWEET",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8203,
    name: "Spinach & Feta Turnover Puff",
    price: 230,
    tag: "SAVORY",
    image:
      "https://images.unsplash.com/photo-1585478259736-3d46785f534b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8204,
    name: "Strawberry Jam Puff Slice",
    price: 215,
    tag: "SWEET",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8205,
    name: "Mushroom & Pepper Puff",
    price: 225,
    tag: "SAVORY",
    image:
      "https://images.unsplash.com/photo-1568471173242-461f0a730452?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8206,
    name: "Chocolate Custard Puff",
    price: 255,
    tag: "SWEET",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = puffHeroAssets.fallbackPuff;
};

const Puff = ({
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
      category: "PUFF",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const allPuffs = [...puffFeaturedThree, ...morePuffsList];

  const filteredPuffs = allPuffs.filter((item) => {
    const matchesSearch = !q || item.name.toLowerCase().includes(q);
    const matchesTag = selectedTag === "ALL" || item.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* Top Category Strip */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {puffTopCategories.map((item) => {
            const isActive = item === "Puff";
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

      {/* Breadcrumb: Home > Puff */}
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
          <span className="text-[#26201B] font-medium">Puff</span>
        </div>
      </div>

      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={puffHeroAssets.leftImage}
            alt="Golden Flaky Puffs"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 sm:px-10 py-10">
          <h1 className="font-serif-luxury italic text-4xl sm:text-5xl font-bold text-[#111111] leading-tight">
            Golden <br /> Puffs
          </h1>
          <p className="text-xs sm:text-[13px] text-[#222222] font-medium leading-relaxed mt-5 max-w-xs">
            Crisp, flaky layers baked fresh with savory fillings and sweet glazes for tea time.
          </p>
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#111111] mt-6">
            LIGHT &amp; FLAKY PERFECTION
          </p>
        </div>

        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={puffHeroAssets.rightImage}
            alt="Freshly Baked Puff Pastries"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Featured 3 Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.25em] uppercase text-[#111111] mb-10">
          PUFF
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {puffFeaturedThree.map((item) => (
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

      {/* All Puffs with Filter */}
      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8 border-t border-[#EFECE6]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.2em] uppercase text-[#111111]">
              ALL PUFFS ({filteredPuffs.length})
            </h2>

            <div className="flex flex-wrap gap-2">
              {["ALL", "SAVORY", "SWEET"].map((tag) => (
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
            {filteredPuffs.map((item) => (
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

export default Puff;