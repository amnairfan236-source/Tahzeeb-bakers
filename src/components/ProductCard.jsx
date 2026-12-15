import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#ECE2D4] overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3 left-3 bg-[#3B1E12]/90 text-[#D4AF37] text-xs font-medium px-3 py-1 rounded-full">
          {product.badge}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center text-xs text-[#8C6D46] mb-1">
            <span>{product.category}</span>
            <span>{product.weight}</span>
          </div>
          <h4 className="font-serif-luxury text-xl font-bold text-[#2C1810]">
            {product.name}
          </h4>
          <p className="text-xs text-gray-600 mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#F2ECE1] flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 block">Price</span>
            <span className="text-lg font-bold text-[#3B1E12]">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-[#3B1E12] hover:bg-[#D4AF37] text-white hover:text-[#2C1810] px-4 py-2.5 rounded-full text-xs font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-plus"></i> Add to Basket
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;