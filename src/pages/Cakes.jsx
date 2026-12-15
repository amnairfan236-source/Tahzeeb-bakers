import React, { useState } from "react";

const cakeTopCategories = [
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

const cakeHeroPanels = {
  left: {
    label: "Fresh",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=85",
  },
  center: {
    label: "Chocolate Chip",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85",
  },
  right: {
    label: "Cake",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85",
  },
};

const showcaseTopRow = [
  {
    id: 311,
    name: "Walnut Crumble Celebration Cake",
    price: 2750,
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 312,
    name: "Classic Pound Loaf Slices",
    price: 1490,
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 313,
    name: "Mango Glaze Cream Cake",
    price: 2450,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  },
];

const cakeCollectionsRow = [
  {
    key: "MOUSSE",
    label: "MOUSSE CAKE",
    productId: 321,
    name: "Belgian Chocolate Mousse Cake",
    price: 2890,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "BUTTERCREAM",
    label: "BUTTERCREAM CAKE",
    productId: 322,
    name: "Coffee & Mocha Buttercream Cake",
    price: 2650,
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "CHEESECAKES",
    label: "CHEESECAKES",
    productId: 323,
    name: "Caramel Lotus Cheesecake",
    price: 3150,
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85",
  },
];

const allCakesList = [
  {
    id: 301,
    name: "Coffee Fudge Cake (2 Lbs)",
    price: 2650,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 302,
    name: "Belgian Chocolate Fudge Cake",
    price: 2850,
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 303,
    name: "Classic English Tea Cake",
    price: 1450,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 304,
    name: "Pineapple Fresh Cream Cake",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 305,
    name: "Red Velvet Cream Cheese Cake",
    price: 2950,
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 306,
    name: "Dry Fruit & Honey Loaf Cake",
    price: 1650,
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 307,
    name: "Black Forest Chocolate Cake",
    price: 2550,
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 308,
    name: "Vanilla Almond Sponge Cake",
    price: 1850,
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
  },
];

const Cakes = ({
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
      category: "CAKES",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const filteredCakes = allCakesList.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    if (selectedStyle === "ALL") return matchesSearch;
    return (
      matchesSearch &&
      item.name.toLowerCase().includes(selectedStyle.toLowerCase())
    );
  });

  return (
    <div className="bg-white text-[#1E1A17]">
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {cakeTopCategories.map((item) => {
            const isActive = item === "Cakes";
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
          <span className="text-[#26201B] font-medium">Cakes</span>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3">
        <div className="relative h-64 sm:h-80 md:h-[390px] overflow-hidden">
          <img
            src={cakeHeroPanels.left.image}
            alt={cakeHeroPanels.left.label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/15 flex items-start justify-center pt-5">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#8A5A12] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              {cakeHeroPanels.left.label}
            </span>
          </div>
        </div>

        <div className="relative h-64 sm:h-80 md:h-[390px] overflow-hidden bg-[#B7C4AF]">
          <img
            src={cakeHeroPanels.center.image}
            alt={cakeHeroPanels.center.label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#9CAF94]/30 flex items-start justify-center pt-5 px-2 text-center">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#8A5A12] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
              {cakeHeroPanels.center.label}
            </span>
          </div>
        </div>

        <div className="relative h-64 sm:h-80 md:h-[390px] overflow-hidden">
          <img
            src={cakeHeroPanels.right.image}
            alt={cakeHeroPanels.right.label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/15 flex items-start justify-center pt-5">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#8A5A12] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              {cakeHeroPanels.right.label}
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111] mb-10">
          EXPLORE THE CAKE COLLECTION.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {showcaseTopRow.map((cake) => (
            <div
              key={cake.id}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-full h-60 sm:h-64 overflow-hidden bg-[#F5F2EC]">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="text-sm font-bold text-[#141414] mt-3.5">
                {cake.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#222222] mt-1">
                PKR{" "}
                {cake.price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <button
                onClick={() => handleAddAndOpen(cake)}
                className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 rounded-full transition cursor-pointer"
              >
                ADD TO BASKET
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {cakeCollectionsRow.map((sub) => {
            const isSelected = selectedStyle === sub.key;
            return (
              <div
                key={sub.key}
                onClick={() =>
                  setSelectedStyle((prev) =>
                    prev === sub.key ? "ALL" : sub.key
                  )
                }
                className={`group cursor-pointer flex flex-col items-center text-center rounded-sm transition ${
                  isSelected ? "ring-2 ring-[#C8102E]" : ""
                }`}
              >
                <div className="w-full h-60 sm:h-64 overflow-hidden bg-[#F5F2EC] relative">
                  <img
                    src={sub.image}
                    alt={sub.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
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
                    className="opacity-0 group-hover:opacity-100 absolute bottom-3 right-3 bg-[#C8102E] text-white text-[10px] font-semibold tracking-wider uppercase px-3.5 py-1.5 rounded-full shadow transition cursor-pointer"
                  >
                    + Add (PKR {sub.price})
                  </button>
                </div>
                <span className="mt-4 text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#111111]">
                  {sub.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="pt-8 border-t border-[#EFECE6]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg sm:text-xl font-semibold tracking-[0.18em] uppercase text-[#111111]">
              ALL CAKES ({filteredCakes.length})
            </h3>
            {selectedStyle !== "ALL" && (
              <button
                onClick={() => setSelectedStyle("ALL")}
                className="text-xs text-[#C8102E] underline cursor-pointer"
              >
                Show All Cakes
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredCakes.map((cake) => (
              <div
                key={cake.id}
                className="flex flex-col items-center text-center"
              >
                <div className="w-full h-48 bg-[#F4F5F7] overflow-hidden">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#141414] mt-3">
                  {cake.name}
                </h4>
                <p className="text-xs font-medium text-[#141414] mt-1">
                  PKR{" "}
                  {cake.price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <button
                  onClick={() => handleAddAndOpen(cake)}
                  className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[10px] font-semibold tracking-[0.12em] uppercase px-6 py-2 rounded-full transition cursor-pointer"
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

export default Cakes;