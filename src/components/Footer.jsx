import React, { useState } from "react";

const categoryColOne = [
  { label: "Cakes", categoryKey: "CAKES" },
  { label: "Biscuits", categoryKey: "BISCUITS" },
  { label: "Pastries", categoryKey: "PASTRY" },
  { label: "Salads", categoryKey: "SALAD" },
  { label: "Bread", categoryKey: "BREAD" },
];

const categoryColTwo = [
  { label: "Pizzas", categoryKey: "PIZZA" },
  { label: "Donuts", categoryKey: "PASTRY" },
  { label: "Snacks", categoryKey: "SNACKS" },
  { label: "Puffs", categoryKey: "PUFFS" },
  { label: "Buns", categoryKey: "BREAD" },
];

const companyLinks = [
  { label: "Contact us", info: "UAN: 051-111-824-933 | info@tehzeeb.com" },
  { label: "About us", info: "Tehzeeb — 114+ years of baking heritage in Pakistan." },
  { label: "Terms & Conditions", info: "Orders prepared fresh daily; peak hour delivery times may vary." },
  { label: "Privacy Policy", info: "Your contact and order details are used solely to fulfill orders." },
];

const servicesLinks = [
  { label: "B2B", info: "Corporate & event bulk confectionery orders available." },
  { label: "Art of Gifting", categoryKey: "GIFTING" },
  { label: "Built My Cake", categoryKey: "CAKES" },
  { label: "Pick-up", info: "Self pick-up available from flagship branches." },
];

const quickLinks = [
  { label: "FAQ's", info: "Open daily 7:00 a.m. – 3:00 a.m. with cash on delivery & pickup." },
  { label: "My Account", action: "account" },
  { label: "Our Stores", info: "Islamabad • Rawalpindi • Lahore • Wah" },
  { label: "Upload Payment Proof", action: "cart" },
];

const Footer = ({
  onSelectCategory,
  onOpenCart,
  onOpenAccount,
}) => {
  const [email, setEmail] = useState("");
  const [subscribedMsg, setSubscribedMsg] = useState("");
  const [activeNotice, setActiveNotice] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribedMsg(`Subscribed ${email.trim()} for Tehzeeb updates & events.`);
    setEmail("");
  };

  const handleCategoryLink = (categoryKey) => {
    if (onSelectCategory) {
      onSelectCategory(categoryKey);
    }
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLinkClick = (item) => {
    if (item.categoryKey) {
      handleCategoryLink(item.categoryKey);
      return;
    }
    if (item.action === "account" && onOpenAccount) {
      onOpenAccount();
      return;
    }
    if (item.action === "cart" && onOpenCart) {
      onOpenCart();
      return;
    }
    if (item.info) {
      setActiveNotice(`${item.label}: ${item.info}`);
    }
  };

  return (
    <footer className="bg-[#ECE6DB] text-[#26221E] border-t border-[#DFD7C8] mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-12 pb-10">
        {/* Top Row: Newsletter Heading + Email Input & Subscribe Button */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-12 border-b border-[#DCD3C3]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#1E1A17]">
              Enter the world of Tehzeeb
            </h2>
            <p className="text-xs sm:text-sm text-[#4D4640] mt-1.5">
              News, Bakery Creation &amp; Latest events in stores.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-stretch sm:items-center w-full lg:w-auto gap-0 sm:min-w-[460px] shadow-xs"
          >
            <div className="flex items-center flex-1 bg-white border border-[#D4CCC0] sm:border-r-0 px-3.5 py-2.5">
              <i className="fa-regular fa-envelope text-[#4D4640] text-sm mr-3"></i>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address *"
                className="w-full text-xs sm:text-sm text-[#1E1A17] placeholder-[#5A534C] bg-transparent focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#444444] hover:bg-[#2A2A2A] text-white text-xs sm:text-sm font-medium px-8 py-3 transition cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>

        {subscribedMsg && (
          <div className="mt-4 bg-white/80 border border-[#CFC5B4] text-xs sm:text-sm text-[#1E1A17] px-4 py-2.5 rounded flex items-center justify-between">
            <span>{subscribedMsg}</span>
            <button
              onClick={() => setSubscribedMsg("")}
              className="text-xs text-[#6E655B] hover:text-black cursor-pointer ml-4"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}

        {/* Links Columns: Categories (2 sub-cols), Company, Services, Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pt-10">
          {/* Categories (Spans 5 cols with 2 inner columns) */}
          <div className="lg:col-span-5">
            <h3 className="text-base sm:text-[17px] font-semibold tracking-[0.1em] text-[#1E1A17] mb-4">
              Categories
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm text-[#4A433D]">
              <ul className="space-y-2.5">
                {categoryColOne.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => handleLinkClick(item)}
                      className="hover:text-[#C8102E] transition cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {categoryColTwo.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => handleLinkClick(item)}
                      className="hover:text-[#C8102E] transition cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-base sm:text-[17px] font-semibold tracking-[0.1em] text-[#1E1A17] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A433D]">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleLinkClick(item)}
                    className="hover:text-[#C8102E] transition cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-base sm:text-[17px] font-semibold tracking-[0.1em] text-[#1E1A17] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A433D]">
              {servicesLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleLinkClick(item)}
                    className="hover:text-[#C8102E] transition cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base sm:text-[17px] font-semibold tracking-[0.1em] text-[#1E1A17] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A433D]">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleLinkClick(item)}
                    className="hover:text-[#C8102E] transition cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {activeNotice && (
          <div className="mt-8 bg-white/85 border border-[#CFC5B4] text-xs sm:text-sm text-[#26221E] px-4 py-3 rounded flex items-center justify-between">
            <span>{activeNotice}</span>
            <button
              onClick={() => setActiveNotice("")}
              className="text-xs text-[#6E655B] hover:text-black cursor-pointer ml-4"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;