import React, { useState } from "react";

const biscuitTopCategories = [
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

const heroAssets = {
  cookiesPhoto:
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=85",
  giftBoxPhoto:
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85",
  fallbackBiscuit:
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
};

const royalCollectionThree = [
  {
    id: 5101,
    name: "Royal Biscuit Collection (Assorted Tin)",
    price: 2890,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5102,
    name: "Royal Biscuit Collection-250 g",
    price: 725,
    image:
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5103,
    name: "Royal Biscuit Collection-500 g",
    price: 1445,
    image:
      "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?auto=format&fit=crop&w=800&q=80",
  },
];

const biscottiCollectionFour = [
  {
    id: 5201,
    name: "Almond Biscotti",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5202,
    name: "Chocolate Walnut Biscotti",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5203,
    name: "Multiseed Biscotti",
    price: 1750,
    image:
      "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5204,
    name: "Pistachio Biscotti",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
  },
];

const royalVarietyThree = [
  {
    id: 5301,
    name: "Pistachio Ladoo Biscuit",
    price: 920,
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5302,
    name: "Zeera Biscuit",
    price: 680,
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5303,
    name: "Black Currant Biscuit",
    price: 790,
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
  },
];

const almondKhataiFour = [
  {
    id: 5401,
    name: "Almond Khatai Box - 12 Pcs",
    price: 1100,
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5402,
    name: "Almond Khatai Box - 7 Pcs",
    price: 680,
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5403,
    name: "Almond Khatai Fancy Box",
    price: 2720,
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5404,
    name: "Almond Khatai Tin",
    price: 1470,
    image:
      "https://images.unsplash.com/photo-1605197161470-5d2a9af0ac7e?auto=format&fit=crop&w=800&q=80",
  },
];

const moreBiscuitsEight = [
  {
    id: 5501,
    name: "Chocolate Crisp",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5502,
    name: "Countryside Biscuit",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1514517604298-cf80e0fb7f1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5503,
    name: "Cranberry Cookies",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1533910534207-90f31029a78e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5504,
    name: "Flax Snap",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5505,
    name: "Lemon Crisp",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5506,
    name: "Oatlay",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5507,
    name: "Sesame Snap",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5508,
    name: "Vanilla Crisp",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1527515545081-5db817172677?auto=format&fit=crop&w=800&q=80",
  },
];

const customBoxOptions = [
  { id: "c1", name: "Almond Khatai", price: 680 },
  { id: "c2", name: "Zeera Biscuit", price: 680 },
  { id: "c3", name: "Pistachio Ladoo Biscuit", price: 920 },
  { id: "c4", name: "Black Currant Biscuit", price: 790 },
  { id: "c5", name: "Cranberry Cookies", price: 1200 },
  { id: "c6", name: "Lemon Crisp", price: 650 },
];

const formatPkr = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const handleImageFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = heroAssets.fallbackBiscuit;
};

const Biscuit = ({
  onSelectCategoryPage,
  onAddToCart,
  onOpenCart,
  onBackHome,
  searchQuery = "",
}) => {
  const [showAllVariety, setShowAllVariety] = useState(false);
  const [isCustomBoxOpen, setIsCustomBoxOpen] = useState(false);
  const [selectedBoxIds, setSelectedBoxIds] = useState(["c1", "c2", "c3"]);

  const handleAddAndOpen = (item) => {
    onAddToCart({
      ...item,
      category: "BISCUIT",
    });
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const toggleBoxSelection = (id) => {
    setSelectedBoxIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomBox = () => {
    const picked = customBoxOptions.filter((opt) =>
      selectedBoxIds.includes(opt.id)
    );
    if (picked.length === 0) return;

    const totalPrice = picked.reduce((sum, item) => sum + item.price, 0);
    handleAddAndOpen({
      id: `custom-box-${picked.map((p) => p.id).join("-")}`,
      name: `Custom Biscuit Box (${picked.map((p) => p.name).join(", ")})`,
      price: totalPrice,
      image: heroAssets.giftBoxPhoto,
    });
    setIsCustomBoxOpen(false);
  };

  const q = searchQuery.trim().toLowerCase();
  const filterBySearch = (list) =>
    q ? list.filter((item) => item.name.toLowerCase().includes(q)) : list;

  const visibleVariety = showAllVariety
    ? [...royalVarietyThree, ...moreBiscuitsEight.slice(0, 5)]
    : royalVarietyThree;

  return (
    <div className="bg-white text-[#1E1A17]">
      <div className="bg-white border-b border-[#EFECE6] overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 min-w-max">
          {biscuitTopCategories.map((item) => {
            const isActive = item === "Biscuit";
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
          <span className="text-[#26201B] font-medium">Biscuit</span>
        </div>
      </div>

      <section className="relative w-full h-[360px] sm:h-[420px] md:h-[450px] overflow-hidden bg-[#F7F5F2]">
        <img
          src={heroAssets.cookiesPhoto}
          alt="Royal Biscuit Collection"
          onError={handleImageFallback}
          className="w-full h-full object-cover object-right"
        />
        <div className="w-[72%] sm:w-[46%] md:w-[36%] h-full bg-[#1F4E78]/92 flex flex-col items-center justify-center text-center px-5 sm:px-8 relative z-10">
          <h1 className="font-serif-luxury italic text-3xl sm:text-4xl md:text-[42px] text-[#E6B85C] leading-tight font-semibold">
            Royal <br /> Biscuit Collection
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#F4D078] mt-4 leading-snug max-w-[230px]">
            An out-of-this-world biscuit collection
          </p>
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#E6B85C] mt-5">
            - EXQUISITE SELECTION -
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111] mb-10">
          ROYAL BISCUIT COLLECTION
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filterBySearch(royalCollectionThree).map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full h-56 sm:h-64 bg-[#F7F8FA] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="text-sm font-bold text-[#141414] mt-4">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1.5">
                {formatPkr(item.price)}
              </p>
              <button
                onClick={() => handleAddAndOpen(item)}
                className="mt-3.5 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-7 py-2.5 transition cursor-pointer"
              >
                ADD TO BASKET
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="h-64 sm:h-72 md:h-80 overflow-hidden bg-[#F5D033]">
            <img
              src={heroAssets.giftBoxPhoto}
              alt="Royal Biscuits Gift Box"
              onError={handleImageFallback}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="h-64 sm:h-72 md:h-80 bg-[#FDF7E7] flex items-center justify-center p-6">
            <button
              onClick={() => setIsCustomBoxOpen(true)}
              className="w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-dashed border-[#1E1A17] flex items-center justify-center hover:scale-105 transition cursor-pointer"
            >
              <span className="text-base sm:text-lg font-medium tracking-[0.2em] uppercase text-[#C8102E] underline underline-offset-4">
                CREATE
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111] mb-10">
          THE BISCOTTI COLLECTION
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filterBySearch(biscottiCollectionFour).map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full h-48 sm:h-52 bg-[#F7F8FA] overflow-hidden">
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
              <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1.5">
                {formatPkr(item.price)}
              </p>
              <button
                onClick={() => handleAddAndOpen(item)}
                className="mt-3.5 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2.5 transition cursor-pointer"
              >
                ADD TO BASKET
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FAF7F0] py-14 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111]">
            ROYAL BISCUIT VARIETY
          </h2>
          <div className="text-center mt-2 mb-10">
            <button
              onClick={() => setShowAllVariety((prev) => !prev)}
              className="text-xs font-medium tracking-[0.16em] uppercase text-[#C8102E] underline cursor-pointer"
            >
              {showAllVariety ? "SHOW LESS" : "VIEW ALL"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-48 sm:h-52 bg-white flex items-center justify-center">
                <button
                  onClick={() => setIsCustomBoxOpen(true)}
                  className="w-36 h-36 rounded-full border border-dashed border-[#2C2623] flex items-center justify-center hover:scale-105 transition cursor-pointer"
                >
                  <span className="text-sm font-medium tracking-[0.2em] uppercase text-[#C8102E] underline underline-offset-4">
                    CREATE
                  </span>
                </button>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#141414] mt-3.5">
                Customize Biscuit Box
              </p>
            </div>

            {filterBySearch(visibleVariety).map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div className="w-full h-48 sm:h-52 bg-white overflow-hidden">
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
                <p className="text-xs font-semibold text-[#141414] mt-1">
                  {formatPkr(item.price)}
                </p>
                <button
                  onClick={() => handleAddAndOpen(item)}
                  className="mt-2.5 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[10px] font-semibold tracking-[0.12em] uppercase px-5 py-2 transition cursor-pointer"
                >
                  ADD TO BASKET
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14">
        <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111] leading-snug mb-10">
          SHOP PAKISTAN&apos;S FAVORITE <br /> ALMOND KHATAI
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filterBySearch(almondKhataiFour).map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full h-48 sm:h-52 bg-[#F7F8FA] overflow-hidden">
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
              <p className="text-xs sm:text-sm font-semibold text-[#141414] mt-1.5">
                {formatPkr(item.price)}
              </p>
              <button
                onClick={() => handleAddAndOpen(item)}
                className="mt-3.5 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2.5 transition cursor-pointer"
              >
                ADD TO BASKET
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FDF8EC] py-14 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl sm:text-[28px] font-medium tracking-[0.22em] uppercase text-[#111111] leading-snug mb-10">
            MORE TO LOVE, OTHER THAN <br /> ROYAL BISCUIT
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filterBySearch(moreBiscuitsEight).map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div className="w-full h-48 sm:h-52 bg-white overflow-hidden">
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
                  className="mt-3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2.5 transition cursor-pointer"
                >
                  ADD TO BASKET
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isCustomBoxOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif-luxury text-xl font-bold text-[#2C1810]">
                Customize Biscuit Box
              </h3>
              <button
                onClick={() => setIsCustomBoxOpen(false)}
                className="text-gray-500 hover:text-black cursor-pointer"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto mb-4">
              {customBoxOptions.map((opt) => {
                const checked = selectedBoxIds.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between border border-gray-200 rounded-lg px-3.5 py-2 text-xs sm:text-sm cursor-pointer hover:bg-[#FAF7F0]"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBoxSelection(opt.id)}
                        className="accent-[#C8102E]"
                      />
                      <span className="font-medium text-[#1E1A17]">
                        {opt.name}
                      </span>
                    </span>
                    <span className="font-semibold text-[#2C1810]">
                      {formatPkr(opt.price)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="text-xs sm:text-sm font-bold text-[#141414]">
                Total:{" "}
                {formatPkr(
                  customBoxOptions
                    .filter((o) => selectedBoxIds.includes(o.id))
                    .reduce((s, o) => s + o.price, 0)
                )}
              </span>
              <button
                onClick={handleAddCustomBox}
                disabled={selectedBoxIds.length === 0}
                className="bg-[#C8102E] disabled:opacity-40 hover:bg-[#A60C25] text-white text-xs font-semibold tracking-wider uppercase px-5 py-2.5 rounded-full cursor-pointer"
              >
                ADD BOX TO BASKET
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Biscuit;