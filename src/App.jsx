import React, { useState } from "react";
import TopNavbar from "./components/TopNavbar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Cakes from "./pages/Cakes";
import Biscuit from "./pages/Biscuit";
import Pastry from "./pages/Pastry";
import Bread from "./pages/Bread";
import Puff from "./pages/Puff";
import Gifting from "./pages/Gifting";
import DeliverNationwide from "./pages/DeliverNationwide";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { categoryDetails } from "./data/categoriesData";

const navToCategoryMap = {
  PIZZA: "Pizza",
  CAKES: "Cakes",
  BISCUITS: "Biscuit",
  BISCUIT: "Biscuit",
  PASTRY: "Pastry",
  PASTRIES: "Pastry",
  BREAD: "Bread",
  BREADS: "Bread",
  PUFFS: "Puff",
  PUFF: "Puff",
  GIFTING: "Gifting",
  SNACKS: "Snack",
  SALAD: "Salad",
  "DELIVER NATIONWIDE": "Deliver Nationwide",
  "PACKED ITEM": "Deliver Nationwide",
};

const dedicatedPages = new Set([
  "Cakes",
  "Biscuit",
  "Pastry",
  "Bread",
  "Puff",
  "Gifting",
  "Deliver Nationwide",
]);

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeCategoryPage, setActiveCategoryPage] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleNavbarCategoryClick = (navKey) => {
    if (navKey === "ALL") {
      setSelectedCategory("ALL");
      setActiveCategoryPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const mappedPage = navToCategoryMap[navKey];
    if (
      mappedPage &&
      (dedicatedPages.has(mappedPage) || categoryDetails[mappedPage])
    ) {
      setSelectedCategory(navKey);
      setActiveCategoryPage(mappedPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setSelectedCategory(navKey);
      setActiveCategoryPage(null);
    }
  };

  const handleSelectCategoryPage = (categoryName) => {
    if (categoryName === "Packed Item") {
      setActiveCategoryPage("Deliver Nationwide");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (dedicatedPages.has(categoryName) || categoryDetails[categoryName]) {
      setActiveCategoryPage(categoryName);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBackHome = () => {
    setSelectedCategory("ALL");
    setActiveCategoryPage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderActiveCategoryView = () => {
    const sharedProps = {
      onSelectCategoryPage: handleSelectCategoryPage,
      onAddToCart: handleAddToCart,
      onOpenCart: () => setIsCartOpen(true),
      onBackHome: handleBackHome,
      searchQuery,
    };

    if (activeCategoryPage === "Cakes") {
      return <Cakes {...sharedProps} />;
    }
    if (activeCategoryPage === "Biscuit") {
      return <Biscuit {...sharedProps} />;
    }
    if (activeCategoryPage === "Pastry") {
      return <Pastry {...sharedProps} />;
    }
    if (activeCategoryPage === "Bread") {
      return <Bread {...sharedProps} />;
    }
    if (activeCategoryPage === "Puff") {
      return <Puff {...sharedProps} />;
    }
    if (activeCategoryPage === "Gifting") {
      return <Gifting {...sharedProps} />;
    }
    if (activeCategoryPage === "Deliver Nationwide") {
      return <DeliverNationwide {...sharedProps} />;
    }
    return <Category {...sharedProps} activeCategory={activeCategoryPage} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#2C1810]">
      <TopNavbar />

      {activeCategoryPage ? (
        <>
          <div className="bg-[#2C1810]">
            <Navbar
              cartCount={totalItems}
              onOpenCart={() => setIsCartOpen(true)}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={handleNavbarCategoryClick}
              onOpenAccount={() => setIsAccountOpen(true)}
            />
          </div>

          {renderActiveCategoryView()}
        </>
      ) : (
        <>
          <Hero
            cartCount={totalItems}
            onOpenCart={() => setIsCartOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleNavbarCategoryClick}
            onOpenAccount={() => setIsAccountOpen(true)}
          />

          <Home
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleNavbarCategoryClick}
          />
        </>
      )}

      <Footer
        onSelectCategory={handleNavbarCategoryClick}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        clearCart={clearCart}
      />

      {isAccountOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif-luxury text-xl font-bold text-[#3B1E12]">
                Tahzeeb Account
              </h3>
              <button
                onClick={() => setIsAccountOpen(false)}
                className="text-gray-500 hover:text-black cursor-pointer"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsAccountOpen(false);
              }}
              className="space-y-3"
            >
              <input
                type="tel"
                required
                placeholder="Enter Mobile Number (03XX-XXXXXXX)"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C8102E]"
              />
              <button
                type="submit"
                className="w-full bg-[#C8102E] hover:bg-[#A30D25] text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer"
              >
                Continue with OTP
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;