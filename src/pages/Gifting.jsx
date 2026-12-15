import React, { useState } from "react";

const giftingTopCategories = [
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

const giftingHeroAssets = {
  leftImage:
    "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=85",
  rightImage:
    "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1000&q=85",
  fallbackGifting:
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
};

const giftingFeaturedThree = [
  {
    id: 9101,
    name: "Grand Celebration Hamper",
    price: 4950,
    tag: "HAMPER",
    image:
      "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9102,
    name: "Artisan Chocolate & Truffle Box",
    price: 3250,
    tag: "CHOCOLATE",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9103,
    name: "Festive Bakery & Tea Gift Set",
    price: 3850,
    tag: "HAMPER",
    image:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80",
  },
];

const moreGiftingList = [
  {
    id: 9201,
    name: "Luxury Ribbon Gift Basket",
    price: 5400,
    tag: "HAMPER",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9202,
    name: "Assorted Praline Keepsake Box",
    price: 2990,
    tag: "CHOCOLATE",
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9203,
    name: "Eid & Family Feast Gift Box",
    price: 4600,
    tag: "FESTIVE",
    image:
      "https://images.unsplash.com/photo-1514516345957-556ca7c90a29?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9204,
    name: "Golden Sweet Treats Platter",
    price: 3550,
    tag: "FESTIVE",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9205,
    name: "Dark Ganache Gift Tin",
    price: 2650,
    tag: "CHOCOLATE",
    image:
      "https://images.unsplash.com/photo-1526080652727-5b77f74eacd2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9206,
    name: "Corporate Gourmet Gift Box",
    price: 5800,
    tag: "HAMPER",
    image:
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = giftingHeroAssets.fallbackGifting;
};

const Gifting = ({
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
      category: "GIFTING",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const allGifts = [...giftingFeaturedThree, ...moreGiftingList];

  const filteredGifts = allGifts.filter((item) => {
    const matchesSearch = !q || item.name.toLowerCase().includes(q);
    const matchesTag = selectedTag === "ALL" || item.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* Top Category Strip */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {giftingTopCategories.map((item) => {
            const isActive = item === "Gifting";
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

      {/* Breadcrumb: Home > Gifting */}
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
          <span className="text-[#26201B] font-medium">Gifting</span>
        </div>
      </div>

      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={giftingHeroAssets.leftImage}
            alt="Curated Gift Boxes"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 sm:px-10 py-10">
          <h1 className="font-serif-luxury italic text-4xl sm:text-5xl font-bold text-[#111111] leading-tight">
            Thoughtful <br /> Gifting
          </h1>
          <p className="text-xs sm:text-[13px] text-[#222222] font-medium leading-relaxed mt-5 max-w-xs">
            Curated hampers, chocolates, and festive boxes wrapped to celebrate every special occasion.
          </p>
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#111111] mt-6">
            WRAPPED WITH CARE
          </p>
        </div>

        <div className="lg:col-span-4 h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-black">
          <img
            src={giftingHeroAssets.rightImage}
            alt="Festive Gifting Hampers"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Featured 3 Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.25em] uppercase text-[#111111] mb-10">
          GIFTING
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {giftingFeaturedThree.map((item) => (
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

      {/* All Gift Boxes with Filter */}
      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8 border-t border-[#EFECE6]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.2em] uppercase text-[#111111]">
              ALL GIFT BOXES ({filteredGifts.length})
            </h2>

            <div className="flex flex-wrap gap-2">
              {["ALL", "HAMPER", "CHOCOLATE", "FESTIVE"].map((tag) => (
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
            {filteredGifts.map((item) => (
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

export default Gifting;