import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ArrowLeft, Check, AlertCircle, ShoppingBag, ShieldCheck } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { currentProduct, setActiveTab, addToCart } = useStore();

  if (!currentProduct) {
    return (
      <div className="py-20 text-center">
        <p className="text-zinc-500">Product not found. Please return to catalog.</p>
        <button 
          onClick={() => setActiveTab('catalog')}
          className="mt-4 bg-[#2e3d30] text-[#a3e6b5] px-6 py-2 rounded text-xs uppercase font-bold"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL'>('M');
  const [selectedColor, setSelectedColor] = useState<string>(
    currentProduct.variants[0]?.color || 'Default'
  );
  const [quantity, setQuantity] = useState(1);

  // Available colors
  const availableColors = Array.from(new Set(currentProduct.variants.map(v => v.color)));

  // Current variant stock
  const currentVariant = currentProduct.variants.find(
    v => v.size === selectedSize && v.color.toLowerCase() === selectedColor.toLowerCase()
  );
  const stockCount = currentVariant ? currentVariant.stock : 0;

  const handleAddToCart = () => {
    if (stockCount <= 0) {
      alert("This variant is currently out of stock.");
      return;
    }
    addToCart(currentProduct, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Back to Catalog Breadcrumb */}
      <button
        onClick={() => setActiveTab('catalog')}
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Catalog</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Gallery Section */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Thumbnails */}
          <div className="md:col-span-2 flex md:flex-col gap-3 overflow-auto">
            {currentProduct.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative aspect-[3/4] w-20 md:w-full overflow-hidden rounded bg-[#18181b] border transition-all cursor-pointer ${
                  activeImageIndex === idx ? 'border-[#a3e6b5] ring-1 ring-[#a3e6b5]' : 'border-[#222226]'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>

          {/* Main Active Image */}
          <div className="md:col-span-10 aspect-[3/4] w-full bg-[#121214] border border-[#222226] rounded-xl overflow-hidden">
            <img
              src={currentProduct.images[activeImageIndex]}
              alt={currentProduct.name}
              className="w-full h-full object-cover object-top transition-all duration-300"
            />
          </div>
        </div>

        {/* Product Details & Purchase Configuration */}
        <div className="lg:col-span-5 space-y-8 bg-[#121214] border border-[#222226] p-8 rounded-2xl">
          <div>
            <div className="text-[10px] text-[#d4a373] uppercase tracking-widest font-bold mb-1">
              Studio Collection / {currentProduct.category.toUpperCase()}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {currentProduct.name}
            </h1>
            <div className="text-xl font-bold text-[#a3e6b5] mt-2">
              ${currentProduct.price}
            </div>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed pt-4 border-t border-[#222226]">
            {currentProduct.description}
          </p>

          {/* Color Selector */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Accent Color</span>
              <span className="text-xs font-semibold text-[#d4a373]">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {availableColors.map((color) => {
                const isSelected = selectedColor.toLowerCase() === color.toLowerCase();
                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#8c6239] text-white border-[#d4a373]'
                        : 'bg-[#18181b] text-zinc-400 border-[#2a2a30] hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Select Size</span>
              <span className="text-[10px] text-zinc-500 underline cursor-pointer">Sizing Guide</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {(['S', 'M', 'L', 'XL'] as const).map((size) => {
                const isSelected = selectedSize === size;
                const variantForSize = currentProduct.variants.find(
                  v => v.size === size && v.color.toLowerCase() === selectedColor.toLowerCase()
                );
                const hasStock = variantForSize ? variantForSize.stock > 0 : false;

                return (
                  <button
                    key={size}
                    disabled={!hasStock}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#3e6b4e] text-white border-[#a3e6b5] shadow-lg'
                        : hasStock
                        ? 'bg-[#18181b] text-zinc-300 border-[#2a2a30] hover:border-zinc-500'
                        : 'bg-[#18181b]/40 text-zinc-600 border-[#222226] line-through cursor-not-allowed'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stock Availability status */}
          <div className="py-3 px-4 rounded bg-[#18181b] border border-[#222226] flex items-center justify-between text-xs">
            <span className="text-zinc-400">Variant Stock Status:</span>
            {stockCount > 0 ? (
              <span className="flex items-center gap-1.5 text-[#a3e6b5] font-bold">
                <Check className="w-4 h-4" />
                <span>{stockCount} available in stock</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-red-400 font-bold">
                <AlertCircle className="w-4 h-4" />
                <span>Sold out in this size/color</span>
              </span>
            )}
          </div>

          {/* Quantity & Add to Cart button */}
          <div className="space-y-4 pt-4 border-t border-[#222226]">
            <div className="flex items-center gap-4">
              <div className="w-24 bg-[#1b1b1f] border border-[#2e2e34] rounded flex items-center justify-between">
                <button
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(q => q - 1)}
                  className="px-2.5 py-2 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  -
                </button>
                <span className="text-xs font-bold text-white">{quantity}</span>
                <button
                  disabled={quantity >= stockCount}
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-2.5 py-2 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                disabled={stockCount <= 0}
                onClick={handleAddToCart}
                className="flex-1 bg-[#a3e6b5] hover:bg-[#8fd5a1] disabled:bg-zinc-700 disabled:text-zinc-500 text-[#0e0e10] py-3.5 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Shopping Bag</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 uppercase tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3e6b4e]" />
              <span>Complimentary insured shipping in signature eco-box</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
