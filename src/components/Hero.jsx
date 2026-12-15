import React from "react";
import Navbar from "./Navbar";

const HERO_IMAGE_URL =
  "https://tehzeeb.com/media/banners/main/icon/Desktop_Banner_1920px_X_1080px_Tea_Cake-01.png";

const Hero = ({
  cartCount,
  onOpenCart,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onOpenAccount,
}) => {
  const scrollToMenu = () => {
    setSelectedCategory("CAKES");
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-[540px] md:min-h-[620px] flex flex-col justify-between bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(72, 42, 30, 0.35), rgba(215, 174, 148, 0.2), rgba(65, 38, 26, 0.4)), url('${HERO_IMAGE_URL}')`,
      }}
    >
      <Navbar
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onOpenAccount={onOpenAccount}
      />

      <div className="max-w-4xl mx-auto px-4 text-center my-auto py-16">
        <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-bold text-[#4A2810] drop-shadow-[0_1px_10px_rgba(255,255,255,0.75)]">
          
        </h1>

        <div className="flex items-center justify-center gap-3 my-3 text-[#6E4726]">
          <span className="h-[1px] w-16 sm:w-24 bg-[#6E4726]/70"></span>
          <i className="fa-solid fa-wheat-awn text-sm"></i>
          <span className="h-[1px] w-16 sm:w-24 bg-[#6E4726]/70"></span>
        </div>

        <p className="text-base sm:text-xl font-medium text-[#3E220E] drop-shadow-[0_1px_6px_rgba(255,255,255,0.8)]">
        
        </p>
      </div>
    </section>
  );
};

export default Hero;