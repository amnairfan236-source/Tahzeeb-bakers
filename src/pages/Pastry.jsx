import React, { useState } from "react";

const pastryTopCategories = [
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

const pastryHeroAssets = {
  leftRollImage:
    "https://images.unsplash.com/photo-1505253216365-17168a7bc232?auto=format&fit=crop&w=1000&q=85",
  rightHornImage:
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85",
  fallbackPastry:
    "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80",
};

const pastryFeaturedThree = [
  {
    id: 6101,
    name: "Honey Tea Slice Pastry",
    price: 260,
    tag: "DRY",
    image:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6102,
    name: "Crispy Cream Horn Pastry",
    price: 240,
    tag: "CREAM",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6103,
    name: "Dark Chocolate Mousse Pastry",
    price: 340,
    tag: "MOUSSE",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
  },
];

const pastryStyleThree = [
  {
    key: "DRY",
    title: "DRY PASTRY",
    productId: 6201,
    name: "Chocolate Glaze Dry Pastry",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
  },
  {
    key: "CREAM",
    title: "FRESH CREAM PASTRY",
    productId: 6202,
    name: "Rich Fudge Brownie Square",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
  {
    key: "MOUSSE",
    title: "MOUSSE PASTRY",
    productId: 6203,
    name: "Caramel Cheesecake Bar",
    price: 360,
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
  },
];

const sundaeCupItem = {
  id: 6301,
  name: "Mango Sundae Cup",
  price: 390,
  tag: "SUNDAE",
  image:
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
};

const morePastriesList = [
  {
    id: 6401,
    name: "Strawberry Cream Roll Pastry",
    price: 290,
    tag: "CREAM",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6402,
    name: "Pistachio Almond Tartlet",
    price: 350,
    tag: "DRY",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6403,
    name: "Hazelnut Choco Mousse Cup",
    price: 370,
    tag: "MOUSSE",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6404,
    name: "Berry Cream Parfait Cup",
    price: 380,
    tag: "SUNDAE",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = pastryHeroAssets.fallbackPastry;
};

const Pastry = ({
  onSelectCategoryPage,
  onAddToCart,
  onOpenCart,
  onBackHome,
  searchQuery = "",
}) => {
  const [selectedStyle, setSelectedStyle] = useState("ALL");

  const handleAddAndOpen = (item) => {
    onAddToCart({
      ...item,
      category: "PASTRY",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const allPastries = [
    ...pastryFeaturedThree,
    ...pastryStyleThree.map((s) => ({
      id: s.productId,
      name: s.name,
      price: s.price,
      tag: s.key,
      image: s.image,
    })),
    sundaeCupItem,
    ...morePastriesList,
  ];

  const filteredAllPastries = allPastries.filter((item) => {
    const matchesSearch = !q || item.name.toLowerCase().includes(q);
    const matchesStyle = selectedStyle === "ALL" || item.tag === selectedStyle;
    return matchesSearch && matchesStyle;
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      {/* Horizontal Category Strip */}
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {pastryTopCategories.map((item) => {
            const isActive = item === "Pastry";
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

      {/* Breadcrumb: Home > Pastry */}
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
          <span className="text-[#26201B] font-medium">Pastry</span>
        </div>
      </div>

      {/* 3-Panel Hero Banner: Left Image | Pastry Collection Center | Right Image */}
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-[#ECE7DE]">
        <div className="md:col-span-4 h-64 sm:h-72 md:h-[360px] overflow-hidden bg-[#F4F3F0]">
          <img
            src={pastryHeroAssets.leftRollImage}
            alt="Pastry Roll Selection"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-4 bg-white flex flex-col items-center justify-center text-center px-6 py-10">
          <h1 className="font-serif-luxury italic text-3xl sm:text-4xl font-bold text-[#141414]">
            Pastry Collection
          </h1>
          <div className="w-40 h-[1px] bg-[#2C2623] my-4"></div>
          <p className="text-xs sm:text-[13px] font-bold text-[#141414] leading-relaxed max-w-[260px]">
            An exquisite pastry collection. Loved throughout generations.
          </p>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2C2623] mt-5">
            ARTSIAN STYLE
          </p>
        </div>

        <div className="md:col-span-4 h-64 sm:h-72 md:h-[360px] overflow-hidden bg-[#F4F3F0]">
          <img
            src={pastryHeroAssets.rightHornImage}
            alt="Cream Horn Pastry"
            onError={handleImageFallback}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* PASTRY (3 Cards) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.25em] uppercase text-[#111111] mb-10">
          PASTRY
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pastryFeaturedThree.map((item) => (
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

      {/* DRY PASTRY | FRESH CREAM PASTRY | MOUSSE PASTRY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pastryStyleThree.map((sub) => {
            const isSelected = selectedStyle === sub.key;
            return (
              <div
                key={sub.key}
                onClick={() =>
                  setSelectedStyle((prev) =>
                    prev === sub.key ? "ALL" : sub.key
                  )
                }
                className={`cursor-pointer flex flex-col items-center text-center transition ${
                  isSelected ? "ring-2 ring-[#C8102E] p-2" : ""
                }`}
              >
                <h3 className="text-sm sm:text-base font-medium tracking-[0.22em] uppercase text-[#111111] mb-6">
                  {sub.title}
                </h3>
                <div className="w-full h-60 sm:h-64 bg-[#F7F8FA] overflow-hidden">
                  <img
                    src={sub.image}
                    alt={sub.title}
                    onError={handleImageFallback}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#141414] mt-3.5">
                  {sub.name}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1">
                  {formatPkr(sub.price)}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddAndOpen({
                      id: sub.productId,
                      name: sub.name,
                      price: sub.price,
                      image: sub.image,
                    });
                  }}
                  className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 transition cursor-pointer"
                >
                  ADD TO BASKET
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SUNDAE CUPS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="flex flex-col items-center text-center">
            <div className="w-full h-60 sm:h-64 bg-[#F7F8FA] overflow-hidden">
              <img
                src={sundaeCupItem.image}
                alt={sundaeCupItem.name}
                onError={handleImageFallback}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <h3 className="text-sm sm:text-base font-medium tracking-[0.22em] uppercase text-[#111111] mt-4">
              SUNDAE CUPS
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1">
              {formatPkr(sundaeCupItem.price)}
            </p>
            <button
              onClick={() => handleAddAndOpen(sundaeCupItem)}
              className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 transition cursor-pointer"
            >
              ADD TO BASKET
            </button>
          </div>
        </div>
      </section>

      {/* COMPLETE PASTRY MENU */}
      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8 border-t border-[#EFECE6]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.2em] uppercase text-[#111111]">
              ALL PASTRIES ({filteredAllPastries.length})
            </h2>
            {selectedStyle !== "ALL" && (
              <button
                onClick={() => setSelectedStyle("ALL")}
                className="text-xs font-semibold text-[#C8102E] underline cursor-pointer"
              >
                Reset Filter ({selectedStyle})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAllPastries.map((item) => (
              <div
                key={item.id}
                className="bg-white p-3 flex flex-col items-center text-center border border-[#EFECE6]"
              >
                <div className="w-full h-48 bg-[#F7F8FA] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={handleImageFallback}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#141414] mt-3.5">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1">
                  {formatPkr(item.price)}
                </p>
                <button
                  onClick={() => handleAddAndOpen(item)}
                  className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[10px] font-semibold tracking-[0.12em] uppercase px-5 py-2 transition cursor-pointer"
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

export default Pastry;