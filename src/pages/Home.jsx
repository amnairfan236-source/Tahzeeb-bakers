import React, { useState } from "react";
import { allCategories, bakeryProducts } from "../data/productsData";
import ProductCard from "../components/ProductCard";

const giftCards = [
  {
    key: "BASKET",
    label: "BASKET",
    productId: 8,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
  },
  {
    key: "BISCUITS",
    label: "BISCUITS",
    productId: 9,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80",
  },
  {
    key: "CAKES",
    label: "CAKES",
    productId: 10,
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=700&q=80",
  },
];

const cities = ["Islamabad", "Rawalpindi", "Lahore", "Wah"];

const Home = ({
  onAddToCart,
  onOpenCart,
  searchQuery,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [heritageExpanded, setHeritageExpanded] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  const coffeeCake =
    bakeryProducts.find((item) => item.name === "Coffee Fudge Cake") ||
    bakeryProducts[0];

  const handleCoffeeOrderNow = () => {
    onAddToCart(coffeeCake);
    onOpenCart();
  };

  const handleQuickGiftAdd = (e, productId) => {
    e.stopPropagation();
    const item = bakeryProducts.find((p) => p.id === productId);
    if (item) {
      onAddToCart(item);
      onOpenCart();
    }
  };

  const handleGiftCardClick = () => {
    setSelectedCategory("GIFTING");
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredProducts = bakeryProducts.filter((item) => {
    const matchesCategory =
      selectedCategory === "ALL" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* 1. Menu & Products Grid */}
      <main id="menu" className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8C6D46] font-semibold">
            Freshly Crafted Daily
          </p>
          <h2 className="font-serif-luxury text-3xl md:text-4xl font-bold text-[#3B1E12] mt-1">
            {selectedCategory === "ALL"
              ? "Our Signature Collection"
              : selectedCategory}
          </h2>
        </div>

        <div className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-4 mb-6">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#C8102E] text-white shadow"
                  : "bg-white text-[#3B1E12] border border-[#E2D6C5] hover:border-[#C8102E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No items found in <strong>{selectedCategory}</strong>.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      {/* 2. Coffee Fudge Cake Spotlight */}
      <section className="w-full grid md:grid-cols-12 min-h-[380px] bg-[#14110F] text-white overflow-hidden">
        <div className="md:col-span-5 bg-gradient-to-r from-[#0E0C0A] via-[#171310] to-[#231C17] flex flex-col justify-center px-8 sm:px-14 py-12">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-[34px] font-medium tracking-[0.16em] uppercase text-[#E6C675]">
            COFFEE FUDGE CAKE
          </h2>
          <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed mt-5 max-w-md">
            {coffeeCake.description}
          </p>
          <div className="mt-8">
            <button
              onClick={handleCoffeeOrderNow}
              className="border border-white/60 hover:border-[#E6C675] hover:bg-[#E6C675] hover:text-[#14110F] text-white text-xs sm:text-sm tracking-wide px-10 py-2.5 rounded-md transition cursor-pointer"
            >
              Order Now
            </button>
          </div>
        </div>

        <div className="md:col-span-7 relative min-h-[280px] md:min-h-[380px] bg-[#1E1915]">
          <img
            src={coffeeCake.image}
            alt="Coffee Fudge Cake"
            className="w-full h-full object-cover object-center"
          />
          <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#231C17] to-transparent pointer-events-none"></div>
        </div>
      </section>

      {/* 3. Gifting Section (BASKET, BISCUITS, CAKES) */}
      <section className="bg-[#F2EFE8] py-14 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[0.22em] uppercase text-[#1F1A17]">
              GIFTING
            </h2>
            <p className="text-xs sm:text-sm text-[#4A443F] leading-relaxed mt-3">
              Our gifting collection is thoughtfully crafted to bring joy and a
              smile to your face. Whether it&apos;s a birthday, anniversary, or
              your special day, a gift from Tehzeeb Bakers is a wonderful way to
              express your care for your loved one.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {giftCards.map((card) => (
              <div
                key={card.key}
                onClick={handleGiftCardClick}
                className="group cursor-pointer bg-white/60 hover:bg-white rounded-sm overflow-hidden shadow-xs hover:shadow-md transition"
              >
                <div className="h-56 sm:h-64 overflow-hidden relative">
                  <img
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <button
                    onClick={(e) => handleQuickGiftAdd(e, card.productId)}
                    className="opacity-0 group-hover:opacity-100 absolute bottom-3 right-3 bg-[#C8102E] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded shadow transition cursor-pointer"
                  >
                    + Add Gift
                  </button>
                </div>
                <div className="py-4 text-center bg-[#ECE8DF]">
                  <span className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#1F1A17]">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Classic Baking Tradition (114 Years of Legacy) */}
      <section className="bg-[#FDFBF7] py-14 px-4 sm:px-8 border-t border-[#EFE9DE]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-medium tracking-[0.22em] uppercase text-[#1F1A17]">
            THE CLASSIC BAKING TRADITION
          </h2>
          <p className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-[#3A332E] mt-4">
            114 YEARS OF LEGACY
          </p>

          <p className="text-xs sm:text-sm text-[#5A524C] leading-relaxed mt-5">
            Tehzeeb is a culture, tradition, lifestyle and class of Pakistan, with
            a legacy of more than 114 years.
            <br />
            The bakery is exceedingly popular among the society including
            Presidents, Prime Ministers,
            <br className="hidden sm:inline" /> Diplomats, Royalties and their
            families visiting Pakistan from all across the world.
            <br />
            We believe in making this world a better place by sharing love, empathy
            and happiness.
          </p>

          {heritageExpanded && (
            <p className="text-xs sm:text-sm text-[#4A443F] leading-relaxed mt-4 bg-[#F7F3EB] p-4 rounded-lg border border-[#E7DEC9]">
              Every recipe at Tehzeeb reflects decades of consistency—combining
              time-honored baking techniques, carefully selected ingredients, and
              warm hospitality across every celebration box, tea cake, and
              savory platter.
            </p>
          )}

          <button
            onClick={() => setHeritageExpanded(!heritageExpanded)}
            className="mt-5 text-xs sm:text-sm font-medium text-[#C8102E] hover:underline cursor-pointer"
          >
            {heritageExpanded ? "Show less" : "Read more"}
          </button>
        </div>
      </section>

      {/* 5. Cities & Storefront Banner */}
      <section className="bg-[#FDFBF7] pt-4 pb-8 border-t border-[#EFE9DE]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm tracking-[0.14em] text-[#4A443F]">
            {cities.map((city, index) => (
              <React.Fragment key={city}>
                <button
                  onClick={() =>
                    setSelectedCity((prev) => (prev === city ? null : city))
                  }
                  className={`cursor-pointer transition px-1.5 py-0.5 rounded ${
                    selectedCity === city
                      ? "text-[#C8102E] font-semibold underline"
                      : "hover:text-[#C8102E]"
                  }`}
                >
                  {city}
                </button>
                {index < cities.length - 1 && (
                  <span className="text-[#9C9288]">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {selectedCity && (
            <p className="text-xs text-[#6E4726] mt-2">
              Showing {selectedCity} branches — Open daily 7:00 a.m. – 3:00 a.m.
            </p>
          )}
        </div>

        <div className="max-w-5xl mx-auto px-4 mt-8 flex items-center justify-around sm:justify-between gap-4">
          <span className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#C8102E] tracking-tight">
            Tehzeeb
          </span>

          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#C8102E] border-2 border-[#E5B84B] flex items-end justify-center overflow-hidden shadow">
            <div className="w-9 h-5 sm:w-10 sm:h-6 bg-[#E5B84B] rounded-t-full mb-0.5"></div>
          </div>

          <span className="text-2xl sm:text-4xl font-bold text-[#C8102E]">
            تہذیب
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-4">
          <div className="rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#FAF7F0] relative h-52 sm:h-72">
            <img
              src="https://tehzeeb.com/static/version1796348368/frontend/Magento/tehzeeb_new/en_US/images/scatch.webp"
              alt="Tehzeeb Bakers heritage storefront"
              className="w-full h-full object-cover opacity-25 grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7]/50 to-transparent flex flex-col items-center justify-center text-center px-4">
              <div className="border-t-2 border-x-2 border-[#3B2F28]/70 rounded-t-3xl px-8 sm:px-16 pt-5 pb-3 bg-[#FAF7F0]/85">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#3B2F28] font-semibold">
                  Flagship Confectionery &amp; Bakery
                </p>
                <p className="font-serif-luxury text-lg sm:text-2xl text-[#1F1A17] font-bold mt-1">
                  {selectedCity
                    ? `${selectedCity} Outlets`
                    : "Islamabad • Rawalpindi • Lahore • Wah"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;