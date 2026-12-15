import React, { useState } from "react";

const formatPkr = (amount) =>
  `PKR ${Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const CartDrawer = ({ isOpen, onClose, cart = [], updateQty, clearCart }) => {
  const [step, setStep] = useState("CART"); // "CART" | "CHECKOUT" | "SUCCESS"
  const [paymentMethod, setPaymentMethod] = useState("COD"); // "COD" | "WALLET" | "CARD"
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    city: "Islamabad",
    address: "",
    walletNumber: "",
    cardLastFour: "",
  });
  const [orderId, setOrderId] = useState("");

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );
  const deliveryFee = cart.length > 0 ? 250 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCloseDrawer = () => {
    if (step === "SUCCESS") {
      setStep("CART");
    }
    onClose();
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const generatedId = `TZB-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep("SUCCESS");
    if (clearCart) {
      clearCart();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55">
      <div
        className="flex-1"
        onClick={handleCloseDrawer}
        aria-label="Close Cart Backdrop"
      />

      <aside className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#EFECE6]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFECE6] bg-[#FAF7F0] flex items-center justify-between">
          <div>
            <h2 className="font-serif-luxury text-xl font-bold text-[#2C1810]">
              {step === "CART" && "Your Basket"}
              {step === "CHECKOUT" && "Checkout & Payment"}
              {step === "SUCCESS" && "Order Confirmed"}
            </h2>
            <p className="text-[11px] text-[#6B5E53] mt-0.5">
              {step === "CART" &&
                `${cart.reduce((s, i) => s + i.qty, 0)} item(s) in basket`}
              {step === "CHECKOUT" && "Select delivery details & payment method"}
              {step === "SUCCESS" && `Order Reference: ${orderId}`}
            </p>
          </div>

          <button
            onClick={handleCloseDrawer}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#3B3530] hover:bg-[#EFECE6] cursor-pointer"
            aria-label="Close Basket"
          >
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {step === "CART" && (
            <>
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#FAF7F0] flex items-center justify-center text-[#C8102E] mb-3">
                    <i className="fa-solid fa-basket-shopping text-xl"></i>
                  </div>
                  <p className="text-sm font-semibold text-[#1E1A17]">
                    Your basket is empty
                  </p>
                  <p className="text-xs text-[#6B5E53] mt-1 max-w-xs">
                    Click &ldquo;ADD TO BASKET&rdquo; on any cake, biscuit,
                    pastry, bread, puff, snack, or gift box.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 p-3 rounded-xl border border-[#EFECE6] bg-white"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover bg-[#F5F2EC] shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs sm:text-sm font-bold text-[#141414] truncate">
                          {item.name}
                        </h3>
                        {item.category && (
                          <p className="text-[10px] uppercase tracking-wider text-[#8A7B6E] mt-0.5">
                            {item.category}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-[#C8102E] mt-1">
                          {formatPkr(Number(item.price) * Number(item.qty))}
                        </p>

                        <div className="flex items-center gap-2.5 mt-2.5">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#D8D0C5] flex items-center justify-center text-xs font-bold hover:border-[#C8102E] hover:text-[#C8102E] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold min-w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#D8D0C5] flex items-center justify-center text-xs font-bold hover:border-[#C8102E] hover:text-[#C8102E] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "CHECKOUT" && (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2C1810] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className="w-full border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1810] mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) =>
                    setCustomer({ ...customer, phone: e.target.value })
                  }
                  placeholder="03XX-XXXXXXX"
                  className="w-full border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1810] mb-1">
                  City *
                </label>
                <select
                  value={customer.city}
                  onChange={(e) =>
                    setCustomer({ ...customer, city: e.target.value })
                  }
                  className="w-full border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#C8102E]"
                >
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Other City (Nationwide)">
                    Other City (Nationwide)
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1810] mb-1">
                  Delivery Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({ ...customer, address: e.target.value })
                  }
                  placeholder="House/Flat no, street, sector or landmark"
                  className="w-full border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2C1810] mb-2.5">
                  Payment Method
                </p>

                <div className="space-y-2">
                  <label
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer ${
                      paymentMethod === "COD"
                        ? "border-[#C8102E] bg-[#FFF8F9]"
                        : "border-[#E5DFD5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-semibold">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "COD"}
                        onChange={() => setPaymentMethod("COD")}
                        className="accent-[#C8102E]"
                      />
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[11px] text-[#6B5E53]">Pay at door</span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer ${
                      paymentMethod === "WALLET"
                        ? "border-[#C8102E] bg-[#FFF8F9]"
                        : "border-[#E5DFD5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-semibold">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "WALLET"}
                        onChange={() => setPaymentMethod("WALLET")}
                        className="accent-[#C8102E]"
                      />
                      JazzCash / Easypaisa
                    </span>
                    <span className="text-[11px] text-[#6B5E53]">Mobile wallet</span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer ${
                      paymentMethod === "CARD"
                        ? "border-[#C8102E] bg-[#FFF8F9]"
                        : "border-[#E5DFD5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-semibold">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "CARD"}
                        onChange={() => setPaymentMethod("CARD")}
                        className="accent-[#C8102E]"
                      />
                      Debit / Credit Card
                    </span>
                    <span className="text-[11px] text-[#6B5E53]">Visa / Master</span>
                  </label>
                </div>

                {paymentMethod === "WALLET" && (
                  <div className="mt-2.5">
                    <input
                      type="tel"
                      required
                      value={customer.walletNumber}
                      onChange={(e) =>
                        setCustomer({ ...customer, walletNumber: e.target.value })
                      }
                      placeholder="JazzCash / Easypaisa Number (03XX-XXXXXXX)"
                      className="w-full border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                )}

                {paymentMethod === "CARD" && (
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      maxLength={19}
                      placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                      className="col-span-2 border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#C8102E]"
                    />
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="MM/YY"
                      className="border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#C8102E]"
                    />
                    <input
                      type="password"
                      required
                      maxLength={4}
                      placeholder="CVV"
                      className="border border-[#D8D0C5] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                )}
              </div>
            </form>
          )}

          {step === "SUCCESS" && (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <i className="fa-solid fa-check text-2xl"></i>
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-[#2C1810]">
                Shukriya! Order Placed
              </h3>
              <p className="text-xs text-[#5C534A] mt-2 max-w-xs">
                Your order <span className="font-bold text-[#141414]">{orderId}</span> has
                been received via{" "}
                <span className="font-semibold text-[#141414]">
                  {paymentMethod === "COD"
                    ? "Cash on Delivery"
                    : paymentMethod === "WALLET"
                    ? "JazzCash / Easypaisa"
                    : "Card Payment"}
                </span>
                .
              </p>
              <button
                onClick={() => {
                  setStep("CART");
                  onClose();
                }}
                className="mt-6 bg-[#C8102E] hover:bg-[#A60C25] text-white text-xs font-semibold tracking-wider uppercase px-7 py-2.5 rounded-full cursor-pointer"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          )}
        </div>

        {/* Footer Totals & Action Buttons */}
        {step !== "SUCCESS" && cart.length > 0 && (
          <div className="p-5 border-t border-[#EFECE6] bg-[#FAF7F0] space-y-3">
            <div className="flex justify-between text-xs text-[#5C534A]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#141414]">
                {formatPkr(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-[#5C534A]">
              <span>Delivery Charges</span>
              <span className="font-semibold text-[#141414]">
                {formatPkr(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold text-[#141414] pt-2 border-t border-[#E6DFD3]">
              <span>Total Payable</span>
              <span className="text-[#C8102E]">{formatPkr(grandTotal)}</span>
            </div>

            {step === "CART" ? (
              <button
                onClick={() => setStep("CHECKOUT")}
                className="w-full mt-2 bg-[#C8102E] hover:bg-[#A60C25] text-white text-xs font-semibold tracking-[0.14em] uppercase py-3 rounded-full transition cursor-pointer"
              >
                PROCEED TO PAYMENT
              </button>
            ) : (
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setStep("CART")}
                  className="w-1/3 border border-[#2C1810] text-[#2C1810] text-xs font-semibold uppercase py-3 rounded-full cursor-pointer"
                >
                  BACK
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="w-2/3 bg-[#C8102E] hover:bg-[#A60C25] text-white text-xs font-semibold tracking-[0.12em] uppercase py-3 rounded-full transition cursor-pointer"
                >
                  PAY &amp; PLACE ORDER
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;