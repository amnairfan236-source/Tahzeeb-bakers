import React, { useState } from "react";

const leftNavItems = [
  { key: "PIZZA", label: "PIZZA" },
  { key: "CAKES", label: "CAKES" },
  { key: "BISCUITS", label: "BISCUITS" },
  { key: "PASTRY", label: "PASTRY" },
  { key: "BREAD", label: "BREAD" },
  { key: "PUFFS", label: "PUFFS" },
];

const rightNavItems = [
  { key: "GIFTING", label: "GIFTING" },
  { key: "DELIVER NATIONWIDE", label: "DELIVER NATIONWIDE" },
  { key: "SNACKS", label: "SNACKS" },
  { key: "SALAD", label: "SALAD" },
];

const fulfillmentOptions = [
  { id: "DELIVERY", label: "Delivery to Doorstep" },
  { id: "PICKUP", label: "Store Pickup" },
  { id: "NATIONWIDE", label: "Deliver Nationwide" },
];

const Navbar = ({
  cartCount = 0,
  onOpenCart,
  searchQuery = "",
  setSearchQuery,
  selectedCategory = "ALL",
  setSelectedCategory,
  onOpenAccount,
  currentUser = null,
}) => {
  const [fulfillmentMode, setFulfillmentMode] = useState("DELIVERY");
  const [isFulfillmentOpen, setIsFulfillmentOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavSelect = (key) => {
    setIsMobileMenuOpen(false);
    if (setSelectedCategory) {
      setSelectedCategory(key);
    }
  };

  return (
    <header className="w-full bg-white text-[#1A1A1A] border-b border-[#ECE8E1] sticky top-0 z-40">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-3 pb-3">
        {/* Top Row: Left Fulfillment | Center Logo | Right Call Us, Search, Sign In, Cart */}
        <div className="flex items-center justify-between gap-3">
          {/* Left: Hamburger + HOW DO YOU WANT YOUR PRODUCTS? */}
          <div className="relative flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="w-8 h-8 flex flex-col items-center justify-center gap-[5px] text-[#1A1A1A] hover:text-[#C8102E] cursor-pointer"
              aria-label="Toggle Menu"
            >
              <span className="w-5 h-[1.8px] bg-current block"></span>
              <span className="w-5 h-[1.8px] bg-current block"></span>
              <span className="w-5 h-[1.8px] bg-current block"></span>
            </button>

            <button
              type="button"
              onClick={() => setIsFulfillmentOpen((prev) => !prev)}
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium tracking-[0.06em] uppercase text-[#1E1E1E] hover:text-[#C8102E] cursor-pointer"
            >
              <span>HOW DO YOU WANT YOUR PRODUCTS?</span>
              <i className="fa-solid fa-chevron-down text-[10px]"></i>
            </button>

            {isFulfillmentOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-[#E5DFD5] rounded-xl shadow-xl py-2 z-50">
                <p className="px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8A7B6E]">
                  Active Mode: {fulfillmentMode}
                </p>
                {fulfillmentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setFulfillmentMode(opt.id);
                      setIsFulfillmentOpen(false);
                      if (opt.id === "NATIONWIDE" && setSelectedCategory) {
                        setSelectedCategory("DELIVER NATIONWIDE");
                      }
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-[#FAF7F0] cursor-pointer ${
                      fulfillmentMode === opt.id
                        ? "text-[#C8102E] font-semibold"
                        : "text-[#2C1810]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {fulfillmentMode === opt.id && (
                      <i className="fa-solid fa-check text-[11px]"></i>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Center: Tehzeeb Bakers Emblem & Wordmark */}
          <button
            type="button"
            onClick={() => handleNavSelect("ALL")}
            className="flex flex-col items-center justify-center text-center cursor-pointer shrink-0 px-2"
          >
            <span className="w-9 h-9 rounded-full bg-[#C8102E] border-2 border-[#E6B85C] flex items-center justify-center shadow-sm">
              <i className="fa-solid fa-sun text-[#F4D078] text-base"></i>
            </span>
            <span className="font-serif-luxury text-lg sm:text-xl font-bold text-[#C8102E] leading-none mt-1">
              Tehzeeb
            </span>
            <span className="text-[8px] font-semibold tracking-[0.14em] text-[#C8102E] leading-none mt-0.5">
              Bakers
            </span>
          </button>

          {/* Right: CALL US | Search Tehzeeb | Sign In Icon | Basket/Cart Icon */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="tel:051111843933"
              className="hidden lg:inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-[#1E1E1E] hover:text-[#C8102E]"
            >
              <i className="fa-solid fa-phone text-sm text-[#1E1E1E]"></i>
              <span>CALL US</span>
            </a>

            <div className="relative w-36 sm:w-48 md:w-56">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery && setSearchQuery(e.target.value)
                }
                placeholder="Search Tehzeeb"
                className="w-full h-9 rounded-full border border-[#2C2623] bg-white text-xs text-[#1A1A1A] placeholder-[#5C534A] pl-4 pr-9 focus:outline-none focus:border-[#C8102E]"
              />
              <i className="fa-solid fa-magnifying-glass text-xs text-[#1A1A1A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            </div>

            {/* Sign In / Account Button */}
            <button
              type="button"
              onClick={() => onOpenAccount && onOpenAccount()}
              className="relative flex items-center gap-1.5 text-[#1A1A1A] hover:text-[#C8102E] transition cursor-pointer"
              title={currentUser ? `Signed in: ${currentUser.name}` : "Sign In"}
              aria-label="Sign In"
            >
              <i className="fa-regular fa-user text-lg sm:text-xl"></i>
              {currentUser && (
                <span className="hidden sm:inline text-[11px] font-semibold text-[#C8102E] max-w-[75px] truncate">
                  {currentUser.name}
                </span>
              )}
              {currentUser && (
                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span>
              )}
            </button>

            {/* Cart / Basket Icon Button with Badge */}
            <button
              type="button"
              onClick={() => onOpenCart && onOpenCart()}
              className="relative w-9 h-9 flex items-center justify-center text-[#1A1A1A] hover:text-[#C8102E] transition cursor-pointer"
              aria-label="Open Basket"
            >
              <i className="fa-solid fa-bag-shopping text-xl"></i>
              <span className="absolute -top-0.5 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8102E] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Category Row: Left Links | Center Gap | Right Links */}
        <div className="hidden lg:flex items-center justify-between mt-3 pt-1">
          <div className="flex items-center gap-6">
            {leftNavItems.map((item) => {
              const isActive = selectedCategory === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavSelect(item.key)}
                  className={`text-xs font-medium tracking-[0.14em] uppercase transition cursor-pointer ${
                    isActive
                      ? "text-[#C8102E] font-bold underline underline-offset-4"
                      : "text-[#1E1E1E] hover:text-[#C8102E]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-6">
            {rightNavItems.map((item) => {
              const isActive = selectedCategory === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavSelect(item.key)}
                  className={`text-xs font-medium tracking-[0.14em] uppercase transition cursor-pointer ${
                    isActive
                      ? "text-[#C8102E] font-bold underline underline-offset-4"
                      : "text-[#1E1E1E] hover:text-[#C8102E]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Hamburger Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#EFECE6] grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[...leftNavItems, ...rightNavItems].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavSelect(item.key)}
                className={`text-left px-3 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase cursor-pointer ${
                  selectedCategory === item.key
                    ? "bg-[#C8102E] text-white"
                    : "bg-[#FAF7F0] text-[#1E1E1A] hover:bg-[#F2ECE0]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;